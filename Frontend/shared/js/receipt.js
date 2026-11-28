(() => {
    "use strict";

    const OVERLAY_ID = "griyaresikReceiptOverlay";
    const currency = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    });

    const text = value => String(value ?? "").trim();

    function escapeHtml(value) {
        return text(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function formatCode(value) {
        if (window.GriyaResikCode && typeof window.GriyaResikCode.format === "function") {
            return window.GriyaResikCode.format(value) || "#—";
        }

        const id = text(value).replace(/^#+\s*/, "");
        return id ? `#${id}` : "#—";
    }

    function normalize(booking) {
        const source = booking || {};
        const addons = Array.isArray(source.addonItems)
            ? source.addonItems
            : Array.isArray(source.addons)
                ? source.addons
                : [];

        return {
            id: source.id,
            status: text(source.status) || "Menunggu konfirmasi",
            customerName: text(source.customerName || source.customer_name),
            phone: text(source.phone || source.customer_phone),
            serviceName: text(source.serviceName || source.service_name),
            packageName: text(source.packageName || source.package_name || source.package),
            room: text(source.room || source.propertyType || source.place_type),
            date: text(source.date || source.booking_date),
            time: text(source.time || source.booking_time),
            sessionLabel: text(source.sessionLabel),
            address: text(source.address),
            payment: text(source.payment || source.payment_method).toUpperCase() || "Belum dipilih",
            paymentStatus:
                text(source.paymentStatus || source.payment_status) || "Belum diverifikasi",
            total: Number(source.total ?? source.price ?? source.total_price ?? 0),
            notes: text(source.notes),
            addons: addons
                .map(item => typeof item === "string"
                    ? { name: item, price: null, quantity: 1 }
                    : {
                        name: text(item && item.name),
                        price: item && item.price != null ? Number(item.price) : null,
                        quantity: Number(item && item.quantity) || 1
                    })
                .filter(item => item.name)
        };
    }

    function scheduleLabel(data) {
        const rawDate = data.date;
        const dateValue = rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
            ? `${rawDate}T12:00:00+07:00`
            : rawDate;
        const date = dateValue ? new Date(dateValue) : null;

        const dateLabel = date && !Number.isNaN(date.getTime())
            ? new Intl.DateTimeFormat("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Asia/Jakarta"
            }).format(date)
            : "Belum ditentukan";

        const timeMatch =
            data.time.match(/^(\d{2}:\d{2})/) ||
            data.sessionLabel.match(/^(\d{2}:\d{2})/);
        const clock = timeMatch ? timeMatch[1] : "";
        const timeLabel = clock
            ? `${clock} WIB`
            : data.sessionLabel || "Jam belum ditentukan";

        return `${dateLabel}, ${timeLabel}`;
    }

    function buildHtml(booking) {
        const data = normalize(booking);
        const packageLabel = data.packageName || data.serviceName || "Layanan GriyaResik";
        const serviceLabel = [
            data.room ? `1× ${data.room}` : "1 layanan",
            packageLabel
        ].filter(Boolean).join(" — ");

        const addonRows = data.addons.map(addon => {
            const price = Number.isFinite(addon.price)
                ? currency.format(addon.price)
                : "";

            return `
                <div class="row">
                    <dt>Layanan tambahan</dt>
                    <dd>
                        <span>${escapeHtml(addon.name)}</span>
                        ${addon.quantity > 1 ? `<small>${addon.quantity}× hitungan</small>` : ""}
                        ${price ? `<small>${escapeHtml(price)}</small>` : ""}
                    </dd>
                </div>
            `;
        }).join("");

        const noteRow = data.notes
            ? `
                <div class="row">
                    <dt>Catatan</dt>
                    <dd>${escapeHtml(data.notes)}</dd>
                </div>
            `
            : "";

        return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bukti Reservasi ${escapeHtml(formatCode(data.id))}</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 14mm;
        }

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            background: #fff;
            color: #193e2f;
            font-family: Inter, "Plus Jakarta Sans", Arial, sans-serif;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        .receipt {
            padding: 32px;
            border: 1px solid #eadbd7;
            border-radius: 18px;
            background: #fff;
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            padding-bottom: 25px;
            border-bottom: 1px solid #fae9e9;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 13px;
        }

        .logo {
            display: grid;
            place-items: center;
            width: 46px;
            height: 46px;
            border-radius: 10px;
            background: #fae9e9;
        }

        .logo img {
            display: block;
            width: 34px;
            height: 34px;
            object-fit: contain;
        }

        h1 {
            margin: 0 0 5px;
            font-size: 23px;
            letter-spacing: -.5px;
        }

        .subtitle,
        .label,
        .hint {
            margin: 0;
            color: #64748b;
            font-size: 13px;
        }

        .status {
            display: flex;
            align-items: center;
            gap: 7px;
            max-width: 190px;
            padding: 8px 12px;
            border: 1px solid #d4e4d8;
            border-radius: 30px;
            background: #e8eee5;
            font-size: 12px;
            font-weight: 700;
            text-align: center;
        }

        .dot {
            flex-shrink: 0;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #193e2f;
        }

        .reservation {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin: 27px 0 24px;
            padding: 22px 20px;
            border: 1px solid #fae9e9;
            border-radius: 14px;
            background: #fdfbfb;
        }

        .label {
            margin-bottom: 8px;
            color: #94a3b8;
            font-size: 12px;
            font-weight: 700;
        }

        #receiptCode {
            font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
            font-size: 24px;
            font-weight: 800;
            overflow-wrap: anywhere;
        }

        .payment {
            text-align: right;
            color: #64748b;
            font-size: 13px;
        }

        .payment strong {
            display: block;
            margin-top: 6px;
            color: #193e2f;
            font-size: 15px;
        }

        dl {
            margin: 0;
        }

        .row {
            display: grid;
            grid-template-columns: 160px 1fr;
            gap: 16px;
            padding: 14px 0;
            border-bottom: 1px solid #f1f5f4;
        }

        .row dt {
            color: #64748b;
            font-size: 13px;
            font-weight: 700;
        }

        .row dd {
            margin: 0;
            white-space: pre-line;
            font-size: 14px;
            line-height: 1.6;
        }

        .row dd small {
            display: block;
            color: #64748b;
            font-size: 12px;
        }

        .total {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin-top: 26px;
            padding: 22px 20px;
            border-radius: 14px;
            background: #193e2f;
            color: #fff;
        }

        .total span {
            color: #d7e5dc;
            font-size: 13px;
            font-weight: 700;
        }

        .total strong {
            display: block;
            font-size: 24px;
        }

        .total small {
            display: block;
            margin-top: 4px;
            color: #d7e5dc;
            font-size: 12px;
        }

        .hint {
            margin-top: 18px;
            text-align: center;
            font-size: 12px;
        }

        @media print {
            .receipt {
                padding: 0;
                border: 0;
                border-radius: 0;
            }
        }
    </style>
</head>
<body>
    <article class="receipt">
        <header>
            <div class="brand">
                <span class="logo">
                    <img src="/images/Logo%20griya%20Resik.png" alt="Logo GriyaResik">
                </span>
                <div>
                    <h1>Bukti Reservasi</h1>
                    <p class="subtitle">GriyaResik Layanan Resmi</p>
                </div>
            </div>

            <div class="status">
                <span class="dot"></span>
                <span>${escapeHtml(data.status)}</span>
            </div>
        </header>

        <section class="reservation">
            <div>
                <div class="label">KODE RESERVASI</div>
                <div id="receiptCode">${escapeHtml(formatCode(data.id))}</div>
            </div>

            <div class="payment">
                <span>Metode pembayaran</span>
                <strong>${escapeHtml(data.payment)}</strong>
            </div>
        </section>

        <dl>
            <div class="row">
                <dt>Pelanggan</dt>
                <dd>${escapeHtml(data.customerName) || "—"}</dd>
            </div>

            <div class="row">
                <dt>Kontak</dt>
                <dd>${escapeHtml(data.phone) || "—"}</dd>
            </div>

            <div class="row">
                <dt>Layanan</dt>
                <dd>${escapeHtml(serviceLabel)}</dd>
            </div>

            ${addonRows}

            <div class="row">
                <dt>Jadwal kunjungan</dt>
                <dd>${escapeHtml(scheduleLabel(data))}</dd>
            </div>

            <div class="row">
                <dt>Lokasi</dt>
                <dd>${escapeHtml(data.address) || "—"}</dd>
            </div>

            ${noteRow}
        </dl>

        <footer class="total">
            <span>Total Tagihan</span>
            <div>
                <strong>${escapeHtml(currency.format(Number.isFinite(data.total) ? data.total : 0))}</strong>
                <small>Status pembayaran: ${escapeHtml(data.paymentStatus)}</small>
            </div>
        </footer>

        <p class="hint">Simpan atau cetak halaman ini sebagai bukti reservasi GriyaResik.</p>
    </article>
</body>
</html>`;
    }

    let restoreOverflow = null;
    let keydownHandler = null;

    function close() {
        document.getElementById(OVERLAY_ID)?.remove();

        if (restoreOverflow !== null) {
            document.body.style.overflow = restoreOverflow;
            restoreOverflow = null;
        }

        if (keydownHandler) {
            document.removeEventListener("keydown", keydownHandler);
            keydownHandler = null;
        }
    }

    function preview(booking) {
        close();

        restoreOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const overlay = document.createElement("div");
        overlay.id = OVERLAY_ID;
        overlay.style.cssText =
            "position:fixed;inset:0;z-index:2147483647;display:flex;" +
            "align-items:center;justify-content:center;padding:20px;" +
            "background:rgba(12,28,21,.62);";

        const panel = document.createElement("div");
        panel.style.cssText =
            "width:min(920px,100%);max-height:94vh;display:flex;flex-direction:column;" +
            "gap:14px;padding:16px;border-radius:18px;background:#f8f5f0;" +
            "box-shadow:0 24px 70px rgba(0,0,0,.28);";

        const toolbar = document.createElement("div");
        toolbar.style.cssText =
            "display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;";

        const title = document.createElement("strong");
        title.textContent = "Pratinjau Bukti Reservasi";
        title.style.cssText = "font-size:16px;color:#193e2f;";

        const actions = document.createElement("div");
        actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = "Tutup";
        closeButton.style.cssText =
            "padding:9px 14px;border:1px solid #d4e4d8;border-radius:10px;" +
            "background:#fff;color:#193e2f;font-weight:700;cursor:pointer;";
        closeButton.addEventListener("click", close);

        const printButton = document.createElement("button");
        printButton.type = "button";
        printButton.textContent = "Cetak / Simpan PDF";
        printButton.style.cssText =
            "padding:9px 14px;border:0;border-radius:10px;background:#193e2f;" +
            "color:#fff;font-weight:700;cursor:pointer;";
        printButton.addEventListener("click", () => {
            frame.contentWindow.focus();
            frame.contentWindow.print();
        });

        const frame = document.createElement("iframe");
        frame.title = "Pratinjau Bukti Reservasi";
        frame.setAttribute("aria-label", "Pratinjau Bukti Reservasi");
        frame.style.cssText =
            "width:100%;height:min(74vh,980px);border:1px solid #eadbd7;" +
            "border-radius:12px;background:#fff;";
        frame.srcdoc = buildHtml(booking);

        actions.append(closeButton, printButton);
        toolbar.append(title, actions);
        panel.append(toolbar, frame);
        overlay.append(panel);
        document.body.append(overlay);

        keydownHandler = event => {
            if (event.key === "Escape") close();
        };
        document.addEventListener("keydown", keydownHandler);

        overlay.addEventListener("click", event => {
            if (event.target === overlay) close();
        });

        printButton.focus({ preventScroll: true });
    }

    window.GriyaResikReceipt = Object.freeze({ buildHtml, preview, close });
})();
