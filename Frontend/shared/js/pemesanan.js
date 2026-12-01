// ==================================================
// GRIYARESIK - DATA PEMESANAN (TERHUBUNG API)
// ==================================================

// ==================================================
// 1. CEK LOGIN ADMIN
// ==================================================

const userData = sessionStorage.getItem("griyaresikUser");

let currentUser = null;

try {
    currentUser = JSON.parse(userData) || {};
} catch (error) {
    currentUser = {};
}

if (!userData || !currentUser.role) {

    alert("Silakan login terlebih dahulu.");

    window.location.href = "login.html";

}


// ==================================================
// 2. PROFIL ADMIN
// ==================================================

const adminName =

    currentUser.name ||
    currentUser.nama ||
    currentUser.fullName ||
    "Administrator";

document.getElementById("adminName").textContent = adminName;

document.getElementById("adminAvatar").textContent =
    adminName.charAt(0).toUpperCase();


// ==================================
// LOGOUT
// ==================================

document.getElementById("logoutBtn")
    .addEventListener("click", function () {

        const confirmLogout = confirm(
            "Apakah kamu yakin ingin logout?"
        );

        if (confirmLogout) {

            sessionStorage.removeItem("griyaresikUser");
            sessionStorage.removeItem("token");

            window.location.href = "Beranda before login.html";

        }

    });


// ==================================================
// 3. MOBILE SIDEBAR
// ==================================================

const sidebar = document.getElementById("sidebar");

document.getElementById("mobileToggle").addEventListener("click", function() {

    sidebar.classList.toggle("show");

});


// ==================================================
// 4. DATA DARI BACKEND
// ==================================================

let bookings = [];
let workers = [];

const STATUS_OPTIONS = [
    ["pending", "Menunggu"],
    ["assigned", "Menunggu Konfirmasi Worker"],
    ["processing", "Diproses"],
    ["completed", "Selesai"],
    ["cancelled", "Dibatalkan"]
];

async function apiRequest(urlPath, options = {}) {

    const token = sessionStorage.getItem("token");

    if (!token) throw new Error("Silakan login terlebih dahulu.");

    const response = await fetch(window.API_URL + urlPath, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...(options.headers || {})
        }
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(payload.message || "Permintaan gagal.");
    }

    return payload;

}

function normalizePhone(value) {

    const digits = String(value || "").replace(/\D/g, "");

    if (!digits) return "";
    if (digits.startsWith("0")) return "62" + digits.slice(1);
    if (digits.startsWith("62")) return digits;
    if (digits.startsWith("8")) return "62" + digits;

    return digits;

}

function waLink(phone, bookingId) {

    const normalized = normalizePhone(phone);

    if (!normalized) return "";

    const message =
        `Halo GriyaResik, saya ingin bertanya tentang pesanan #${bookingId}.`;

    return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;

}

function mapStatus(status) {

    const raw = String(status || "").trim().toLowerCase();

    if (raw === "pending" || raw === "assigned") {
        return "Menunggu Konfirmasi";
    }

    if (raw === "processing") return "Sedang Dikerjakan";
    if (raw === "completed") return "Selesai";
    if (raw === "cancelled") return "Dibatalkan";

    return status || "Menunggu Konfirmasi";

}

function mapPaymentStatus(status) {

    const raw = String(status || "").trim().toLowerCase();

    if (
        ["paid", "success", "successful", "completed", "lunas"]
            .includes(raw)
    ) {
        return "Lunas";
    }

    if (raw === "expired") return "Kedaluwarsa";
    if (raw === "rejected") return "Ditolak";
    if (raw === "refunded") return "Dikembalikan";

    return "Belum dibayar";

}

function mapPaymentMethod(method) {

    const raw = String(method || "").trim().toLowerCase();

    if (raw === "qris") return "QRIS";
    if (raw === "bank_transfer") return "Transfer Bank BCA";

    return method || "—";

}

function mapBooking(row) {

    const worker = workers.find(item =>
        Number(item.id) === Number(row.worker_id)
    );

    return {

        id: String(row.id),
        customer: row.customer_name || "Customer",
        phone: normalizePhone(row.customer_phone),
        email: row.customer_email || "-",
        service: [
            row.service_name,
            row.package_name
        ].filter(Boolean).join(" — ") || "-",
        date: String(row.booking_date || "").slice(0, 10),
        time: String(row.booking_time || "").slice(0, 5),
        total: Number(row.total_price || 0),
        status: mapStatus(row.status),
        rawStatus: String(row.status || "pending").trim().toLowerCase(),
        paymentStatus: mapPaymentStatus(row.payment_status),
        paymentMethod: mapPaymentMethod(row.payment_method),
        workerId: row.worker_id ? Number(row.worker_id) : null,
        workerName: row.worker_name || worker?.name || "Belum ditugaskan",
        workerPhone: normalizePhone(row.worker_phone || worker?.phone),
        address: row.address || "-",
        notes: row.notes || "-",
        addons: Array.isArray(row.addons) ? row.addons : [],
        whatsappUrl: ""

    };

}

async function loadBookings() {

    const tableBody = document.getElementById("bookingTableBody");

    try {

        const [bookingPayload, workerPayload] = await Promise.all([
            apiRequest("/api/bookings"),
            apiRequest("/api/admin/workers")
        ]);

        workers = Array.isArray(workerPayload.workers)
            ? workerPayload.workers
            : [];

        bookings = (bookingPayload.bookings || []).map(mapBooking);

        updateStats();
        renderBookings();

    } catch (error) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="message-row">
                    ${escapeHTML(error.message || "Data pemesanan gagal dimuat.")}
                </td>
            </tr>
        `;

    }

}


// ==================================================
// 5. FORMAT RUPIAH
// ==================================================

function formatRupiah(value) {

    return "Rp " + Number(value || 0).toLocaleString("id-ID");

}


// ==================================================
// 6. FORMAT TANGGAL
// ==================================================

function formatTanggal(date) {

    if (!date) return "-";

    const tanggal = new Date(date + "T00:00:00");

    if (isNaN(tanggal.getTime())) return date;

    return tanggal.toLocaleDateString("id-ID", {

        day: "2-digit",

        month: "long",

        year: "numeric"

    });

}


// ==================================================
// 7. UPDATE STATISTIK
// ==================================================

function updateStats() {

    document.getElementById("totalBookings").textContent =
        bookings.length;

    document.getElementById("waitingBookings").textContent =

        bookings.filter(booking =>

            booking.status === "Menunggu Konfirmasi"

        ).length;


    document.getElementById("processBookings").textContent =

        bookings.filter(booking =>

            booking.status === "Sedang Dikerjakan"

        ).length;


    document.getElementById("doneBookings").textContent =

        bookings.filter(booking =>

            booking.status === "Selesai"

        ).length;

}


// ==================================================
// 8. CLASS STATUS
// ==================================================

function getStatusClass(status) {

    switch (status) {

        case "Menunggu Konfirmasi":
            return "status-waiting";

        case "Sedang Dikerjakan":
            return "status-process";

        case "Selesai":
            return "status-done";

        case "Dibatalkan":
            return "status-cancel";

        default:
            return "";

    }

}


// ==================================================
// 9. ESCAPE HTML
// ==================================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

        "&": "&amp;",

        "<": "&lt;",

        ">": "&gt;",

        '"': "&quot;",

        "'": "&#039;"

    })[char]);

}


// ==================================================
// 10. MENAMPILKAN DATA PEMESANAN
// ==================================================

function renderBookings() {

    const tableBody = document.getElementById("bookingTableBody");

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const statusValue =
        document.getElementById("statusFilter").value;

    const dateValue =
        document.getElementById("dateFilter").value;


    const filtered = bookings.filter(booking => {

        const matchesSearch =

            String(booking.id || "")
                .toLowerCase()
                .includes(searchValue)

            ||

            String(booking.customer || "")
                .toLowerCase()
                .includes(searchValue);


        const matchesStatus =

            statusValue === "" ||

            booking.status === statusValue;


        const matchesDate =

            dateValue === "" ||

            booking.date === dateValue;


        return matchesSearch && matchesStatus && matchesDate;

    });


    tableBody.innerHTML = "";


    if (filtered.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td colspan="7">

                    <div class="empty-state">

                        <div class="empty-icon">
                            📭
                        </div>

                        <h3>Belum Ada Data Pemesanan</h3>

                        <p>
                            Data pemesanan customer akan muncul
                            setelah terdapat transaksi pemesanan.
                        </p>

                    </div>

                </td>

            </tr>

        `;

        return;

    }


    filtered.forEach(booking => {

        const initial = String(booking.customer || "C")
            .charAt(0)
            .toUpperCase();

        const paymentNoteParts = [
            booking.paymentMethod,
            booking.paymentStatus
        ].filter(value => value && value !== "—");

        const paymentNote = `<div style="font-size:11px;margin-top:4px;color:#64846a;">${escapeHTML(paymentNoteParts.join(" · "))}</div>`;

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>

                <span class="order-id">
                    #${escapeHTML(booking.id)}
                </span>

            </td>


            <td>

                <div class="customer-info">

                    <div class="avatar">
                        ${escapeHTML(initial)}
                    </div>

                    <div>

                        <span class="customer-name">
                            ${escapeHTML(booking.customer)}
                        </span>

                        <span class="customer-phone">
                            ${escapeHTML(booking.phone || "-")}
                        </span>

                    </div>

                </div>

            </td>


            <td>

                <span class="service-name">
                    ${escapeHTML(booking.service)}
                </span>

            </td>


            <td>
                ${escapeHTML(formatTanggal(booking.date))}
            </td>


            <td>

                <span class="total-price">
                    ${formatRupiah(booking.total)}
                </span>

            </td>


            <td>

                <span class="status ${getStatusClass(booking.status)}">
                    ${escapeHTML(booking.status)}
                </span>

                ${paymentNote}

            </td>


            <td>

                <button
                    class="btn-detail"
                    type="button"
                    data-booking-id="${escapeHTML(booking.id)}"
                >
                    Detail
                </button>

            </td>

        `;

        tableBody.appendChild(row);

    });

}


// ==================================================
// 11. DETAIL PEMESANAN
// ==================================================

function detailRow(label, value) {

    return `

        <div class="detail-row">

            <span>${escapeHTML(label)}</span>

            <span>${value}</span>

        </div>

    `;

}

function showDetail(id) {

    const booking = bookings.find(

        item => String(item.id) === String(id)

    );

    if (!booking) return;


    const detailContent = document.getElementById("detailContent");

    const workerOptions = [

        `<option value="">Pilih petugas</option>`,

        ...workers.map(worker => {

            const selected =
                Number(worker.id) === Number(booking.workerId)
                    ? " selected"
                    : "";

            return `<option value="${escapeHTML(worker.id)}"${selected}>${escapeHTML(worker.name || "-")}</option>`;

        })

    ].join("");

    const statusOptions = STATUS_OPTIONS.map(([value, label]) => {

        const selected =
            value === booking.rawStatus
                ? " selected"
                : "";

        return `<option value="${value}"${selected}>${label}</option>`;

    }).join("");

    const addonText = booking.addons.length
        ? booking.addons.map(item =>
            `${escapeHTML(item.name || "-")} × ${Number(item.quantity || 1)}`
        ).join(", ")
        : "-";

    const waUrl =
        booking.whatsappUrl ||
        waLink(booking.workerPhone, booking.id);

    const waRow = waUrl
        ? detailRow(
            "WhatsApp Petugas",
            `<a href="${escapeHTML(waUrl)}" target="_blank" rel="noopener">Buka WhatsApp →</a>`
        )
        : "";

    detailContent.innerHTML = [

        detailRow("ID Pemesanan", `#${escapeHTML(booking.id)}`),
        detailRow("Nama Customer", escapeHTML(booking.customer)),
        detailRow("Nomor Telepon", escapeHTML(booking.phone || "-")),
        detailRow("Email", escapeHTML(booking.email)),
        detailRow("Layanan", escapeHTML(booking.service)),
        detailRow(
            "Jadwal",
            escapeHTML(formatTanggal(booking.date)) +
                (booking.time ? ` · ${escapeHTML(booking.time)}` : "")
        ),
        detailRow("Alamat", escapeHTML(booking.address)),
        detailRow("Layanan Tambahan", addonText),
        detailRow("Total Pembayaran", formatRupiah(booking.total)),
        detailRow(
            "Status Pemesanan",
            `<span class="status ${getStatusClass(booking.status)}">${escapeHTML(booking.status)}</span>`
        ),
        detailRow("Metode Pembayaran", escapeHTML(booking.paymentMethod)),
        detailRow("Status Pembayaran", escapeHTML(booking.paymentStatus)),
        detailRow("Petugas", escapeHTML(booking.workerName)),
        detailRow("Catatan", escapeHTML(booking.notes)),
        waRow,
        detailRow(
            "Tugaskan Petugas",
            `<select id="assignWorkerSelect">${workerOptions}</select>
             <button class="btn-detail" id="assignWorkerBtn" type="button">Tugaskan</button>`
        ),
        detailRow(
            "Ubah Status",
            `<select id="updateStatusSelect">${statusOptions}</select>
             <button class="btn-detail" id="updateStatusBtn" type="button">Simpan Status</button>`
        )

    ].join("");


    document.getElementById("detailModal").classList.add("show");


    document.getElementById("assignWorkerBtn")
        .addEventListener("click", async function () {

            const select = document.getElementById("assignWorkerSelect");
            const workerId = Number(select.value);

            if (!workerId) {
                alert("Pilih petugas terlebih dahulu.");
                return;
            }

            try {

                const result = await apiRequest(
                    `/api/bookings/${encodeURIComponent(booking.id)}/assign`,
                    {
                        method: "PATCH",
                        body: JSON.stringify({ worker_id: workerId })
                    }
                );

                await loadBookings();
                showDetail(booking.id);

                if (
                    result.whatsappUrl &&
                    confirm("Petugas berhasil ditugaskan. Buka WhatsApp sekarang?")
                ) {
                    window.open(result.whatsappUrl, "_blank");
                }

            } catch (error) {
                alert(error.message);
            }

        });


    document.getElementById("updateStatusBtn")
        .addEventListener("click", async function () {

            const select = document.getElementById("updateStatusSelect");

            try {

                await apiRequest(
                    `/api/bookings/${encodeURIComponent(booking.id)}/status`,
                    {
                        method: "PATCH",
                        body: JSON.stringify({ status: select.value })
                    }
                );

                await loadBookings();
                showDetail(booking.id);

            } catch (error) {
                alert(error.message);
            }

        });

}


// ==================================================
// 12. EVENT TOMBOL DETAIL
// ==================================================

document.getElementById("bookingTableBody")
    .addEventListener("click", function(event) {

        const button = event.target.closest(".btn-detail");

        if (!button) return;

        showDetail(button.dataset.bookingId);

    });


// ==================================================
// 13. TUTUP MODAL
// ==================================================

function closeModal() {

    document.getElementById("detailModal")
        .classList.remove("show");

}


document.getElementById("closeModal")
    .addEventListener("click", closeModal);


document.getElementById("closeDetailBtn")
    .addEventListener("click", closeModal);


document.getElementById("detailModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal();
        }

    });


// ==================================================
// 14. PENCARIAN DAN FILTER
// ==================================================

document.getElementById("searchInput")
    .addEventListener("input", renderBookings);


document.getElementById("statusFilter")
    .addEventListener("change", renderBookings);


document.getElementById("dateFilter")
    .addEventListener("change", renderBookings);


// ==================================================
// 15. REFRESH DATA
// ==================================================

const refreshButton = document.getElementById("refreshBtn");

refreshButton.addEventListener("click", async function() {

    this.disabled = true;

    this.textContent = "Memuat...";

    try {
        await loadBookings();
    } finally {
        this.disabled = false;
        this.textContent = "↻ Refresh Data";
    }

});

document.addEventListener("visibilitychange", function () {

    if (!document.hidden) loadBookings();

});


// ==================================================
// 16. INISIALISASI
// ==================================================

loadBookings();
