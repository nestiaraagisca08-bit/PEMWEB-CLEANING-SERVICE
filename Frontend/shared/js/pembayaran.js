// ================= DATA PEMBAYARAN =================

// Data diambil dari API admin. Tidak ada data contoh lagi.
const payments = [];


// ================= ELEMENT =================

const paymentTableBody = document.getElementById("paymentTableBody");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const methodFilter = document.getElementById("methodFilter");
const dateFilter = document.getElementById("dateFilter");

const totalPayments = document.getElementById("totalPayments");
const successPayments = document.getElementById("successPayments");
const waitingPayments = document.getElementById("waitingPayments");
const totalIncome = document.getElementById("totalIncome");

const detailModal = document.getElementById("detailModal");
const detailContent = document.getElementById("detailContent");
const proofContent = document.getElementById("proofContent");
const modalActions = document.getElementById("modalActions");


// ================= SESSION ADMIN =================

const userData = sessionStorage.getItem("griyaresikUser");

if (!userData) {

    window.location.href = "login.html";

} else {

    try {

        const user = JSON.parse(userData);

        const adminName =
            user.name || user.nama || "Administrator";

        document.getElementById("adminName").textContent = adminName;

        document.getElementById("adminAvatar").textContent =
            adminName.charAt(0).toUpperCase();

    } catch (error) {

        console.error("Gagal membaca data admin:", error);

    }

}


// ================= HELPER =================

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function authHeaders(withJson = false) {
    const headers = {
        Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`
    };

    if (withJson) headers["Content-Type"] = "application/json";

    return headers;
}

function formatRupiah(amount) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(amount) || 0);

}

function formatDate(date) {

    if (!date) return "-";

    const value = String(date).slice(0, 10);

    return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

}

function statusLabel(status) {
    const value = String(status || "").trim().toLowerCase();

    if (["paid", "success", "successful", "completed", "lunas"].includes(value)) {
        return "Berhasil";
    }

    if (["rejected", "ditolak"].includes(value)) return "Ditolak";
    if (["refunded", "dikembalikan"].includes(value)) return "Dikembalikan";
    if (value === "expired") return "Kedaluwarsa";
    if (["pending", "menunggu pembayaran"].includes(value)) {
        return "Menunggu Pembayaran";
    }

    return String(status || "Menunggu Pembayaran");
}

function getStatusClass(status) {

    switch (status) {

        case "Menunggu Pembayaran":
        case "Menunggu Verifikasi":
            return "status-waiting";

        case "Berhasil":
            return "status-done";

        case "Ditolak":
        case "Dikembalikan":
        case "Kedaluwarsa":
            return "status-cancel";

        default:
            return "status-process";

    }

}

function mapPayment(row) {
    const rawStatus = String(
        row.status || row.payment_status || ""
    ).trim().toLowerCase();
    const rawMethod = String(
        row.method || row.payment_method || ""
    ).trim().toLowerCase();
    const method = /qris/i.test(rawMethod)
        ? "QRIS"
        : "Transfer Bank";

    return {
        id: String(row.payment_id || row.id),
        bookingId: Number(row.booking_id),
        orderId: `#${row.booking_id}`,
        customer: String(row.customer_name || "Customer"),
        email: String(row.customer_email || "-"),
        phone: String(row.customer_phone || "-"),
        service: String(row.service_name || "-"),
        method,
        date: String(row.booking_date || "").slice(0, 10),
        amount: Number(row.amount || 0),
        status: statusLabel(rawStatus),
        rawStatus,
        expired: Boolean(row.expired),
        expiresAt: row.expires_at || null,
        proof: row.proof_image
            ? `${window.API_URL}/uploads/${encodeURIComponent(row.proof_image)}`
            : null,
        transactionId: String(row.transaction_id || "-"),
        reference: String(
            row.provider_reference || row.reference || "-"
        ),
        provider: String(row.provider || "-")
    };
}


// ================= AMBIL DATA DARI API =================

async function fetchPayments() {
    if (!sessionStorage.getItem("token")) {
        paymentTableBody.innerHTML = `
            <tr>
                <td colspan="8" class="message-row">
                    Silakan login sebagai admin terlebih dahulu.
                </td>
            </tr>
        `;
        return;
    }

    try {
        const response = await fetch(
            window.API_URL + "/api/admin/payments",
            { headers: authHeaders() }
        );

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Gagal memuat pembayaran.");
        }

        payments.length = 0;
        (payload.payments || []).forEach(row => payments.push(mapPayment(row)));

        renderPayments();
    } catch (error) {
        paymentTableBody.innerHTML = `
            <tr>
                <td colspan="8" class="message-row">
                    ${escapeHtml(error.message || "Gagal memuat data pembayaran.")}
                </td>
            </tr>
        `;
    }
}


// ================= RINGKASAN =================

function updateSummary() {

    totalPayments.textContent = payments.length;

    const success = payments.filter(item =>
        item.status === "Berhasil"
    );

    const waiting = payments.filter(item =>
        item.status === "Menunggu Pembayaran" ||
        item.status === "Menunggu Verifikasi"
    );

    const income = success.reduce((total, item) => {
        return total + item.amount;
    }, 0);

    successPayments.textContent = success.length;

    waitingPayments.textContent = waiting.length;

    totalIncome.textContent = formatRupiah(income);

}


// ================= TAMPILKAN TABEL =================

function renderPayments() {

    const keyword = searchInput.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;

    const selectedMethod = methodFilter.value;

    const selectedDate = dateFilter.value;

    const filteredPayments = payments.filter(item => {

        const searchMatch =
            item.id.toLowerCase().includes(keyword) ||
            item.orderId.toLowerCase().includes(keyword) ||
            item.customer.toLowerCase().includes(keyword);

        const statusMatch =
            !selectedStatus || item.status === selectedStatus;

        const methodMatch =
            !selectedMethod || item.method === selectedMethod;

        const dateMatch =
            !selectedDate || item.date === selectedDate;

        return searchMatch && statusMatch && methodMatch && dateMatch;

    });

    paymentTableBody.innerHTML = "";

    if (filteredPayments.length === 0) {

        paymentTableBody.innerHTML = `

            <tr>

                <td colspan="8">

                    <div class="empty-state">

                        <div class="empty-icon">💳</div>

                        <h3>Belum Ada Transaksi</h3>

                        <p>
                            Belum terdapat data pembayaran.
                            Transaksi akan ditampilkan setelah
                            customer melakukan booking.
                        </p>

                    </div>

                </td>

            </tr>

        `;

        updateSummary();

        return;

    }

    filteredPayments.forEach(item => {

        const initial = escapeHtml(item.customer.charAt(0).toUpperCase());

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                <span class="order-id">#${escapeHtml(item.id)}</span>
            </td>

            <td>

                <div class="customer-info">

                    <div class="avatar">${initial}</div>

                    <div>

                        <span class="customer-name">
                            ${escapeHtml(item.customer)}
                        </span>

                        <span class="customer-phone">
                            ${escapeHtml(item.phone)}
                        </span>

                    </div>

                </div>

            </td>

            <td>
                <span class="order-id">${escapeHtml(item.orderId)}</span>
            </td>

            <td>
                <span class="payment-method">${escapeHtml(item.method)}</span>
            </td>

            <td>
                ${escapeHtml(formatDate(item.date))}
            </td>

            <td>
                <span class="total-price">
                    ${escapeHtml(formatRupiah(item.amount))}
                </span>
            </td>

            <td>

                <span class="status ${getStatusClass(item.status)}">
                    ${escapeHtml(item.status)}
                </span>

            </td>

            <td>

                <button
                    class="btn-detail"
                    data-id="${escapeHtml(item.id)}"
                    type="button"
                >
                    Detail
                </button>

            </td>

        `;

        paymentTableBody.appendChild(row);

    });

    updateSummary();

}


// ================= DETAIL PEMBAYARAN =================

function showDetail(id) {

    const item = payments.find(payment => payment.id === id);

    if (!item) return;

    detailContent.innerHTML = `

        <div class="detail-row">
            <span>ID Pembayaran</span>
            <span>#${escapeHtml(item.id)}</span>
        </div>

        <div class="detail-row">
            <span>ID Pemesanan</span>
            <span>${escapeHtml(item.orderId)}</span>
        </div>

        <div class="detail-row">
            <span>Nama Customer</span>
            <span>${escapeHtml(item.customer)}</span>
        </div>

        <div class="detail-row">
            <span>Email</span>
            <span>${escapeHtml(item.email)}</span>
        </div>

        <div class="detail-row">
            <span>Nomor Telepon</span>
            <span>${escapeHtml(item.phone)}</span>
        </div>

        <div class="detail-row">
            <span>Jenis Layanan</span>
            <span>${escapeHtml(item.service)}</span>
        </div>

        <div class="detail-row">
            <span>Metode Pembayaran</span>
            <span>${escapeHtml(item.method)}</span>
        </div>

        <div class="detail-row">
            <span>Referensi Pembayaran</span>
            <span>${escapeHtml(item.reference)}</span>
        </div>

        <div class="detail-row">
            <span>ID Transaksi</span>
            <span>${escapeHtml(item.transactionId)}</span>
        </div>

        <div class="detail-row">
            <span>Tanggal Transaksi</span>
            <span>${escapeHtml(formatDate(item.date))}</span>
        </div>

        <div class="detail-row">
            <span>Total Pembayaran</span>
            <span>${escapeHtml(formatRupiah(item.amount))}</span>
        </div>

        <div class="detail-row">
            <span>Status</span>
            <span class="status ${getStatusClass(item.status)}">
                ${escapeHtml(item.status)}
            </span>
        </div>

    `;

    if (item.proof) {

        const image = document.createElement("img");

        image.src = item.proof;

        image.alt = "Bukti Pembayaran";

        image.className = "proof-image";

        proofContent.innerHTML = "";

        proofContent.appendChild(image);

    } else {

        proofContent.textContent =
            "Belum ada bukti pembayaran yang diunggah.";

    }

    modalActions.innerHTML = `

        <button class="btn-close" id="closeDetailBtn" type="button">
            Tutup
        </button>

    `;

    if (
        item.method === "QRIS" &&
        item.rawStatus !== "paid" &&
        !item.expired
    ) {

        modalActions.innerHTML += `

            <button
                class="btn-approve"
                id="simulatePaymentBtn"
                type="button"
            >
                Simulasikan Lunas
            </button>

        `;

    }

    if (
        item.method === "Transfer Bank" &&
        item.rawStatus === "pending"
    ) {

        modalActions.innerHTML += `

            <button
                class="btn-reject"
                id="rejectPaymentBtn"
                type="button"
            >
                Tolak
            </button>

            <button
                class="btn-approve"
                id="approvePaymentBtn"
                type="button"
            >
                Verifikasi
            </button>

        `;

    }

    detailModal.classList.add("show");

    document.getElementById("closeDetailBtn")
        .addEventListener("click", closeDetailModal);

    const approveButton = document.getElementById("approvePaymentBtn");

    if (approveButton) {
        approveButton.addEventListener("click", function () {
            updatePaymentStatus(id, "paid", "Berhasil");
        });
    }

    const rejectButton = document.getElementById("rejectPaymentBtn");

    if (rejectButton) {
        rejectButton.addEventListener("click", function () {
            updatePaymentStatus(id, "rejected", "Ditolak");
        });
    }

    const simulateButton = document.getElementById("simulatePaymentBtn");

    if (simulateButton) {
        simulateButton.addEventListener("click", function () {
            simulatePayment(id);
        });
    }

}


// ================= UBAH STATUS PEMBAYARAN =================

async function updatePaymentStatus(id, apiStatus, label) {

    const confirmation = confirm(
        `Apakah kamu yakin ingin mengubah status pembayaran menjadi ${label}?`
    );

    if (!confirmation) return;

    try {
        const response = await fetch(
            window.API_URL +
                `/api/admin/payments/${encodeURIComponent(id)}/status`,
            {
                method: "PATCH",
                headers: authHeaders(true),
                body: JSON.stringify({ status: apiStatus })
            }
        );

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Status gagal diperbarui.");
        }

        const item = payments.find(payment => payment.id === id);

        if (item) {
            item.rawStatus = apiStatus;
            item.status = label;
        }

        closeDetailModal();
        renderPayments();
        alert("Status pembayaran berhasil diperbarui.");
    } catch (error) {
        alert(error.message || "Status pembayaran gagal diperbarui.");
    }

}


// ================= SIMULASI PEMBAYARAN QRIS =================

async function simulatePayment(id) {

    const confirmation = confirm(
        "Simulasikan pembayaran QRIS ini sebagai lunas untuk uji alur?"
    );

    if (!confirmation) return;

    try {
        const response = await fetch(
            window.API_URL + "/api/payments/simulate-paid",
            {
                method: "POST",
                headers: authHeaders(true),
                body: JSON.stringify({ payment_id: Number(id) })
            }
        );

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Simulasi gagal.");
        }

        const item = payments.find(payment => payment.id === id);

        if (item) {
            item.rawStatus = "paid";
            item.status = "Berhasil";
            item.transactionId =
                payload.payment?.transaction_id || item.transactionId;
        }

        closeDetailModal();
        renderPayments();
        alert("Pembayaran disimulasikan lunas. Customer akan melihat status Lunas.");
    } catch (error) {
        alert(error.message || "Simulasi pembayaran gagal.");
    }

}


// ================= TUTUP MODAL =================

function closeDetailModal() {
    detailModal.classList.remove("show");
}


// ================= EVENT MODAL =================

document.getElementById("closeModal")
    .addEventListener("click", closeDetailModal);

detailModal.addEventListener("click", function (event) {

    if (event.target === detailModal) {

        closeDetailModal();

    }

});


// ================= EVENT DETAIL =================

paymentTableBody.addEventListener("click", function (event) {

    const button = event.target.closest(".btn-detail");

    if (!button) return;

    showDetail(button.dataset.id);

});


// ================= SEARCH DAN FILTER =================

searchInput.addEventListener("input", renderPayments);

statusFilter.addEventListener("change", renderPayments);

methodFilter.addEventListener("change", renderPayments);

dateFilter.addEventListener("change", renderPayments);


// ================= REFRESH =================

document.getElementById("refreshBtn")
    .addEventListener("click", fetchPayments);

// Booking baru bisa dibuat di tab lain. Segarkan daftar saat halaman
// Pembayaran dibuka kembali supaya metodenya tidak tampil lama.
document.addEventListener("visibilitychange", function () {

    if (!document.hidden) fetchPayments();

});


// ================= MOBILE SIDEBAR =================

const sidebar = document.getElementById("sidebar");

document.getElementById("mobileToggle")
    .addEventListener("click", function() {

        sidebar.classList.toggle("show");

    });


// ==================================
// LOGOUT
// ==================================

document.getElementById("logoutBtn")
    .addEventListener("click", function () {

        const confirmLogout = confirm(
            "Apakah kamu yakin ingin logout?"
        );

        if (confirmLogout) {

            // Hapus data sesi login
            sessionStorage.removeItem("griyaresikUser");
            sessionStorage.removeItem("token");

            // Kembali ke halaman beranda sebelum login
            window.location.href = "Beranda before login.html";

        }

    });


// ================= INITIAL =================

fetchPayments();
