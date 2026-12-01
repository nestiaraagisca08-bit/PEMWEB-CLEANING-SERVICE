(() => {
    "use strict";

    const BOOKINGS_KEY = "griyaResikBookings";
    const CS_PHONE = "62881026380060";
    const TIME_ZONE = "Asia/Jakarta";
    const REFRESH_INTERVAL = 30_000;

    const $ = id => document.getElementById(id);
    const form = $("searchForm");
    const searchInput = $("orderSearch");

    if (!form || !searchInput) return;

    const currency = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    });

    const dateFormat = new Intl.DateTimeFormat("id-ID", {
        dateStyle: "full",
        timeZone: TIME_ZONE
    });

    const timeFormat = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: TIME_ZONE
    });

    const stages = [
        "Pesanan Dibuat",
        "Dikonfirmasi",
        "Menuju Lokasi",
        "Pengerjaan",
        "Selesai & Review"
    ];

    const statusLabels = {
        pending: "Menunggu Konfirmasi Admin",
        assigned: "Petugas Ditugaskan",
        processing: "Sedang Dikerjakan",
        completed: "Selesai",
        cancelled: "Dibatalkan"
    };

    const packageNames = {
        Basic: "Basic Cleaning",
        Standard: "Standard Cleaning",
        Deep: "Deep Cleaning"
    };

    let currentId = normalizeId(
        new URLSearchParams(window.location.search).get("id")
    );
    let activeBooking = null;

    function text(value) {
        return String(value ?? "").trim();
    }

    function normalizeId(value) {
        if (window.GriyaResikCode && typeof window.GriyaResikCode.parse === "function") {
            return window.GriyaResikCode.parse(value);
        }

        return text(value).replace(/^#\s*/, "").toUpperCase();
    }

    function formatId(value) {
        if (window.GriyaResikCode && typeof window.GriyaResikCode.format === "function") {
            return window.GriyaResikCode.format(value);
        }

        const id = normalizeId(value);
        return id ? `#${id}` : "";
    }

    function put(id, value) {
        const element = $(id);
        if (element) element.textContent = text(value) || "—";
    }

    function make(tag, className, value = "") {
        const element = document.createElement(tag);
        if (className) element.className = className;
        element.textContent = value;
        return element;
    }

    function dateValue(value) {
        if (!value) return null;

        const input = /^\d{4}-\d{2}-\d{2}$/.test(value)
            ? `${value}T12:00:00+07:00`
            : value;

        const date = new Date(input);
        return Number.isNaN(date.getTime()) ? null : date;
    }

    function clock(value) {
        const date = dateValue(value);
        return date ? `${timeFormat.format(date)} WIB` : "—";
    }

    function normalizePhone(value) {
        const digits = text(value).replace(/\D/g, "");
        if (!digits) return "";
        if (digits.startsWith("0")) return "62" + digits.slice(1);
        if (digits.startsWith("62")) return digits;
        if (digits.startsWith("8")) return "62" + digits;
        return digits;
    }

    function mapApiBooking(item) {
        const rawStatus = text(item.status).toLowerCase();
        const date = text(item.booking_date);
        const rawTime = text(item.booking_time);
        const timeMatch = rawTime.match(/^(\d{2}:\d{2})/);
        const time = timeMatch ? timeMatch[1] : rawTime;

        const addonItems = (Array.isArray(item.addons) ? item.addons : [])
            .map(addon => ({
                name: text(addon && addon.name),
                price: Number(addon && addon.price) || 0,
                quantity: Number(addon && addon.quantity) || 1
            }))
            .filter(addon => addon.name);

        const total = Number(item.total_price || 0);
        const addonTotal = addonItems.reduce(
            (sum, addon) => sum + addon.price * addon.quantity,
            0
        );

        return {
            id: item.id,
            rawStatus,
            status: statusLabels[rawStatus] || text(item.status) || "Menunggu konfirmasi",
            serviceName: item.service_name,
            package: item.package_name || "Layanan",
            room: text(item.place_type) || "Layanan",
            roomCount: Number(item.room_count) || 1,
            date,
            time,
            sessionLabel: time,
            address: item.address,
            district: "",
            region: "",
            workerName: item.worker_name,
            workerPhone: normalizePhone(item.worker_phone),
            customerName: item.customer_name,
            phone: item.customer_phone,
            notes: item.notes,
            price: total,
            basePrice: total - addonTotal,
            addonTotal,
            addonItems,
            payment: item.payment_method,
            paymentStatusRaw: text(item.payment_status).toLowerCase(),
            paymentStatus:
                text(item.payment_status).toLowerCase() === "paid"
                    ? "Lunas"
                    : "Belum dibayar",
            paymentId: item.payment_id || null,
            paidAt: item.paid_at,
            createdAt: item.created_at || null,
            updatedAt: item.updated_at || null
        };
    }

    async function getBookings() {
        const token = sessionStorage.getItem("token");

        if (!token) return [];

        const response = await fetch(window.API_URL + "/api/bookings", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Gagal memuat data booking dari server.");
        }

        const payload = await response.json();
        const rows = Array.isArray(payload.bookings) ? payload.bookings : [];

        return rows
            .map(mapApiBooking)
            .filter(booking => normalizeId(booking.id));
    }

    function activeStage(status) {
        if (status === "cancelled") return -1;
        if (status === "pending" || !status) return 0;
        if (status === "assigned") return 1;
        if (status === "processing") return 3;
        if (status === "completed") return 4;

        return 0;
    }

    function renderProgress(booking) {
        const rawStatus = booking.rawStatus;
        const active = activeStage(rawStatus);
        const cancelled = rawStatus === "cancelled";
        const completed = rawStatus === "completed";

        const timestamps = [
            booking.createdAt,
            null,
            null,
            null,
            null
        ];

        const items = stages.map((label, index) => {
            const isDone = !cancelled && (
                index < active || (completed && index === stages.length - 1)
            );
            const isCurrent = !cancelled && !isDone && index === active;
            const item = make("li", isDone ? "done" : isCurrent ? "current" : "");

            if (isCurrent) item.setAttribute("aria-current", "step");
            if (cancelled) item.style.opacity = ".55";

            const dot = make(
                "span",
                "step-dot",
                cancelled ? "×" : String(index + 1)
            );
            dot.setAttribute("aria-hidden", "true");

            const time = cancelled
                ? "Tidak dilanjutkan"
                : dateValue(timestamps[index])
                    ? clock(timestamps[index])
                    : index <= active
                        ? "Waktu belum tercatat"
                        : "Menunggu tahap";

            item.append(dot, make("strong", "", label), make("small", "", time));
            return item;
        });

        $("progress").replaceChildren(...items);
    }

    function addActivity(title, description, timestamp) {
        const item = make("li", "");
        const card = make("div", "activity");
        const header = make("div", "activity-top");

        header.append(make("h3", "", title), make("time", "", clock(timestamp)));
        card.append(header, make("p", "", description));
        item.append(card);
        $("timeline").append(item);
    }

    function billLine(title, description, amount) {
        const row = make("div", "bill-line");
        const detail = make("div", "");
        detail.append(make("strong", "", title));

        if (description) detail.append(make("p", "", description));

        const hasAmount = amount != null && text(amount) !== "";
        const price = hasAmount && Number.isFinite(Number(amount))
            ? currency.format(Number(amount))
            : "—";

        row.append(detail, make("b", "", price));
        return row;
    }

    function renderTimeline(booking, id) {
        const timeline = $("timeline");
        timeline.replaceChildren();

        const customer = text(booking.customerName);
        const schedule = booking.date
            ? ` untuk jadwal pengerjaan ${dateFormat.format(dateValue(booking.date))}`
            : "";
        const slot = booking.sessionLabel
            ? `, pukul ${booking.sessionLabel}`
            : "";

        addActivity(
            "Pesanan Berhasil Dibuat",
            `Pelanggan${customer ? ` ${customer}` : ""} telah menyelesaikan pemesanan online${schedule}${slot}.`,
            booking.createdAt
        );

        if (booking.paymentStatus === "Lunas") {
            const payment = text(booking.payment).toUpperCase();
            addActivity(
                "Pembayaran Terverifikasi Lunas",
                `Transaksi ${payment || "pembayaran"} senilai ${currency.format(booking.price)} telah terverifikasi.`,
                booking.paidAt
            );
        }

        if (["assigned", "processing", "completed"].includes(booking.rawStatus)) {
            addActivity(
                "Petugas Ditugaskan",
                booking.workerName
                    ? `Petugas ${booking.workerName} menerima tugas pemesanan #${id}.`
                    : `Pemesanan #${id} telah menerima petugas.`,
                null
            );
        }

        if (booking.rawStatus === "processing") {
            addActivity(
                "Pengerjaan Dimulai",
                "Petugas telah mengonfirmasi tugas dan mulai mengerjakan layanan.",
                null
            );
        }

        if (booking.rawStatus === "completed") {
            addActivity(
                "Pesanan Selesai",
                "Administrasi menandai pesanan ini selesai.",
                null
            );
        }

        if (booking.rawStatus === "cancelled") {
            addActivity(
                "Pesanan Dibatalkan",
                "Pemesanan ini dibatalkan dan tidak dilanjutkan.",
                null
            );
        }

        $("historyDemoNote").hidden = true;
        put("historySyncText", "Sinkronisasi Aktif");
    }

    function renderWorker(booking, id) {
        const workerName = text(booking.workerName);
        const phone = booking.workerPhone;

        put("workerName", workerName || "Belum ditugaskan");
        put(
            "workerMeta",
            phone
                ? `Kontak petugas: ${phone}`
                : "Petugas belum ditugaskan"
        );

        const waButton = $("workerWhatsapp");
        const phoneButton = $("workerPhone");

        waButton.disabled = !phone;
        waButton.title = phone
            ? `Chat petugas ${workerName || ""}`.trim()
            : "Petugas belum ditugaskan";

        waButton.onclick = phone
            ? () => {
                const message =
                    `Halo ${workerName || "Petugas"}, saya ingin bertanya ` +
                    `tentang pesanan ${formatId(id)}.`;
                window.open(
                    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
                    "_blank",
                    "noopener"
                );
            }
            : null;

        phoneButton.disabled = !phone;
        phoneButton.title = phone
            ? `Telepon petugas ${workerName || ""}`.trim()
            : "Nomor telepon petugas belum tersedia";

        phoneButton.onclick = phone
            ? () => { window.location.href = `tel:${phone}`; }
            : null;
    }

    function renderReceiptAction(booking) {
        const button = $("receiptBtn");
        if (!button) return;

        // Bukti cetak/PDF hanya tersedia setelah pembayaran lunas.
        const paid = [
            "paid",
            "success",
            "successful",
            "completed",
            "lunas"
        ].includes(String(booking.paymentStatusRaw || "").trim().toLowerCase());

        button.hidden = !paid;
        button.style.display = paid ? "" : "none";
        button.disabled = !paid || !window.GriyaResikReceipt;
        button.onclick = () => {
            if (!window.GriyaResikReceipt) {
                alert("Modul bukti reservasi belum tersedia.");
                return;
            }

            window.GriyaResikReceipt.preview({
                id: booking.id,
                status: booking.status,
                customerName: booking.customerName,
                phone: booking.phone,
                room: booking.room,
                packageName: booking.package,
                date: booking.date,
                sessionLabel: booking.sessionLabel,
                address: [booking.address, booking.district, booking.region]
                    .filter(Boolean)
                    .join(", "),
                payment: booking.payment,
                paymentStatus: booking.paymentStatus,
                total: booking.price,
                addonItems: booking.addonItems,
                notes: booking.notes
            });
        };
    }

    function renderBooking(booking) {
        const id = normalizeId(booking.id);
        const packageName = packageNames[booking.package] || text(booking.package);
        const room = text(booking.room);
        const date = dateValue(booking.date);
        const session = text(booking.sessionLabel || booking.time);

        const address = [
            booking.address, booking.district, booking.region
        ].reduce((parts, value) => {
            const part = text(value);
            if (part && !parts.join(", ").toLowerCase().includes(part.toLowerCase())) {
                parts.push(part);
            }
            return parts;
        }, []).join(", ");

        put("orderCode", formatId(id));
        put("orderStatus", booking.status);
        put("packageBadge", packageName);
        put("arrival", [
            date ? dateFormat.format(date) : "",
            session && (/WIB$/i.test(session) ? session : `${session} WIB`)
        ].filter(Boolean).join(" – "));

        put("overviewPackage", packageName);
        put("overviewRoom", room ? `${booking.roomCount}× ${room}` : "");
        put("overviewDistrict", booking.district || booking.region);
        put("overviewAddress", booking.address);
        put("lastUpdated", clock(booking.updatedAt || booking.createdAt));

        put("customerName", booking.customerName);
        put("customerPhone", booking.phone);
        put("customerAddress", address);
        put("customerLandmark", "Belum ada catatan patokan");

        const mapLink = $("mapLink");
        if (address) {
            mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        } else {
            mapLink.removeAttribute("href");
        }

        const note = text(booking.notes);
        put("cleanerNotes", note ? `Instruksi khusus: ${note}` : "");
        $("cleanerNotes").hidden = !note;
        $("roomPhoto").src = "../images/Gambar%20Panjang.png";

        const addons = booking.addonItems.filter(item => item.name);
        const total = booking.price;

        $("billItems").replaceChildren(
            billLine(
                [room, packageName].filter(Boolean).join(" — ") || "Layanan",
                booking.serviceName,
                booking.basePrice
            ),
            ...addons.map(addon => billLine(
                `Add-on ${addon.name}${addon.quantity > 1 ? ` (${addon.quantity}×)` : ""}`,
                "",
                addon.price * addon.quantity
            ))
        );

        put("billTotal", Number.isFinite(Number(total))
            ? currency.format(Number(total))
            : "—");

        put("discountAmount", "- Rp 0");

        const payment = text(booking.payment).toUpperCase();
        const paymentStatus = text(booking.paymentStatus) || "Belum diverifikasi";
        put("paymentBadge", [paymentStatus, payment].filter(Boolean).join(" · "));
        put("paymentTimestamp", clock(booking.paidAt));
        $("paymentNotice").hidden = true;

        renderWorker(booking, id);
        renderTimeline(booking, id);
        renderProgress(booking);
        renderReceiptAction(booking);

        const message = `Halo GriyaResik, saya ingin bertanya tentang pesanan ${formatId(id)}.`;
        $("supportLink").href =
            `https://wa.me/${CS_PHONE}?text=${encodeURIComponent(message)}`;

        activeBooking = booking;
    }

    async function displayOrder(id, options = {}) {
        const bookingId = normalizeId(id);
        const message = $("message");
        const silent = Boolean(options.silent);

        if (!silent) {
            $("orderContent").hidden = true;
            $("empty").hidden = true;
            message.hidden = true;
        }

        try {
            const bookings = await getBookings();

            if (!bookings.length) {
                if (!silent) $("empty").hidden = false;
                return;
            }

            // Backend mengirim booking terbaru lebih dulu (ORDER BY id DESC).
            // Tanpa ?id=, tampilkan booking terbaru, bukan yang paling lama.
            const booking = bookingId
                ? bookings.find(item => normalizeId(item.id) === bookingId)
                : bookings[0];

            if (!booking) {
                message.textContent =
                    `Pesanan ${formatId(bookingId)} tidak ditemukan. Periksa kode reservasinya.`;
                message.hidden = false;
                return;
            }

            renderBooking(booking);
            searchInput.value = formatId(booking.id);

            if (!silent) $("orderContent").hidden = false;
        } catch {
            message.textContent =
                "Data pesanan tidak bisa dimuat. Periksa koneksi atau login kembali.";
            message.hidden = false;
        }
    }

    function setCurrentId(value) {
        currentId = normalizeId(value);

        const url = new URL(window.location.href);
        if (currentId) url.searchParams.set("id", currentId);
        else url.searchParams.delete("id");
        window.history.replaceState(null, "", url.href);
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const id = normalizeId(searchInput.value);
        if (!id) return;

        setCurrentId(id);
        searchInput.value = formatId(id);
        displayOrder(id);
    });

    $("roomPhoto").addEventListener("error", event => {
        event.currentTarget.hidden = true;
    });

    const refreshButton = $("refreshStatusBtn");
    refreshButton.addEventListener("click", async () => {
        refreshButton.disabled = true;
        const originalLabel = refreshButton.textContent;
        refreshButton.textContent = "Memuat...";

        try {
            await displayOrder(
                currentId || (activeBooking && activeBooking.id),
                { silent: true }
            );
        } finally {
            refreshButton.disabled = false;
            refreshButton.textContent = originalLabel;
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden || !currentId) return;
        displayOrder(currentId, { silent: true });
    });

    window.setInterval(() => {
        if (document.hidden || !currentId) return;
        displayOrder(currentId, { silent: true });
    }, REFRESH_INTERVAL);

    put("year", new Date().getFullYear());

    if (currentId) searchInput.value = formatId(currentId);
    displayOrder(currentId);

    window.addEventListener("storage", event => {
        if (event.key === BOOKINGS_KEY) {
            displayOrder(currentId, { silent: true });
        }
    });
})();
