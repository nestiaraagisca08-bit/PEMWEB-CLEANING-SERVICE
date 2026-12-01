const express = require("express");
const router = express.Router();
const {
  db,
  verifyToken,
  verifyAdmin
} = require("../context");

// ==========================================
// HELPER
// ==========================================

function normalizeRole(role) {
    return String(role || "").trim().toLowerCase();
}

function normalizeStatus(value) {
    return String(value || "").trim().toLowerCase();
}

function parseId(value) {
    const id = Number.parseInt(value, 10);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function isPaid(status) {
    return [
        "paid",
        "success",
        "successful",
        "completed",
        "lunas"
    ].includes(normalizeStatus(status));
}

// QRIS mock hanya berlaku 10 menit sejak QR dibuat.
// Waktu disimpan di webhook_payload supaya tidak perlu mengubah tabel database.
const QRIS_LIFETIME_MS = 10 * 60 * 1000;
const NON_PAYMENT_STATUSES = [
    "paid",
    "success",
    "successful",
    "completed",
    "lunas",
    "expired",
    "rejected",
    "refunded"
];
const PROTECTED_BOOKING_IDS = [4, 23, 24, 25, 26, 46, 47];
const PROTECTED_USER_ID = 45;

function qrCreatedAt(row) {
    const payload = row && row.webhook_payload;
    const raw = payload && payload.qr_created_at;

    if (!raw) return null;

    const parsed = new Date(raw);

    return Number.isFinite(parsed.getTime()) ? parsed : null;
}

function paymentExpiresAt(row) {
    const created = qrCreatedAt(row);

    return created
        ? new Date(created.getTime() + QRIS_LIFETIME_MS).toISOString()
        : null;
}

function isExpiredPayment(row) {
    if (!row) return false;

    if (
        isPaid(row.payment_status) ||
        normalizeStatus(row.payment_status) === "expired"
    ) {
        return false;
    }

    const created = qrCreatedAt(row);

    // Baris lama yang belum punya waktu QR tidak kena aturan ini.
    if (!created) return false;

    return Date.now() - created.getTime() >= QRIS_LIFETIME_MS;
}

function isProtectedRow(row) {
    return (
        PROTECTED_BOOKING_IDS.includes(Number(row.booking_id)) ||
        Number(row.user_id) === PROTECTED_USER_ID
    );
}

async function expirePendingQrisPayments() {
    const result = await db.query(
        `
        SELECT
            p.id,
            p.booking_id,
            p.payment_status,
            b.status AS booking_status,
            b.user_id
        FROM public.payments p
        INNER JOIN public.bookings b ON b.id = p.booking_id
        WHERE p.payment_method = 'qris'
          AND p.provider = 'mock'
          AND p.qr_url IS NOT NULL
          AND p.webhook_payload ? 'qr_created_at'
          AND p.payment_status <> ALL($1::text[])
          AND (NOW() - (p.webhook_payload->>'qr_created_at')::timestamp)
              >= ($2::int * interval '1 second')
          AND b.status = 'pending'
          AND NOT (b.id = ANY($3::int[]))
          AND b.user_id <> $4
        `,
        [
            NON_PAYMENT_STATUSES,
            QRIS_LIFETIME_MS / 1000,
            PROTECTED_BOOKING_IDS,
            PROTECTED_USER_ID
        ]
    );

    for (const row of result.rows) {
        if (isProtectedRow(row)) continue;

        await db.query(
            `
            UPDATE public.payments
            SET payment_status = 'expired'
            WHERE id = $1
              AND payment_status <> ALL($2::text[])
            `,
            [row.id, NON_PAYMENT_STATUSES]
        );

        await db.query(
            `
            UPDATE public.bookings
            SET status = 'cancelled'
            WHERE id = $1 AND status = 'pending'
            `,
            [row.booking_id]
        );
    }

    return result.rowCount;
}

function startExpiryScheduler() {
    setTimeout(() => {
        expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );
    }, 1500);

    const timer = setInterval(() => {
        expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );
    }, 60 * 1000);

    if (timer.unref) timer.unref();
}

startExpiryScheduler();

function buildQr(bookingId, amount, reference) {
    const payload =
        `GRIYARESIK-MOCK|booking:${bookingId}|amount:${amount}|ref:${reference}`;

    return {
        reference,
        payload,
        url:
            "https://api.qrserver.com/v1/create-qr-code/" +
            `?size=220x220&data=${encodeURIComponent(payload)}`
    };
}

function mapPayment(row) {
    if (!row) return null;

    return {
        id: row.payment_id || row.id,
        booking_id: row.booking_id,
        payment_id: row.payment_id || row.id,
        provider: row.provider || null,
        reference: row.provider_reference || null,
        qr_payload: row.qr_payload || null,
        qr_url: row.qr_url || null,
        transaction_id: row.transaction_id || null,
        method: row.payment_method || null,
        status: row.payment_status || "pending",
        amount: Number(row.amount || 0),
        paid_at: row.paid_at || null,
        proof_image: row.proof_image || null,
        expires_at: paymentExpiresAt(row),
        expired:
            isExpiredPayment(row) ||
            normalizeStatus(row.payment_status) === "expired"
    };
}

function buildAdminPaymentQuery(whereClause) {
    return `
        SELECT
            p.id AS payment_id,
            p.booking_id,
            p.payment_method,
            p.payment_status,
            p.amount,
            p.paid_at,
            p."proof image" AS proof_image,
            p.provider,
            p.provider_reference,
            p.qr_payload,
            p.qr_url,
            p.transaction_id,
            p.webhook_payload,
            b.total_price,
            b.booking_date,
            b.status AS booking_status,
            u.name AS customer_name,
            u.email AS customer_email,
            u.phone AS customer_phone,
            s.name AS service_name
        FROM public.payments p
        INNER JOIN public.bookings b ON b.id = p.booking_id
        LEFT JOIN public.users u ON u.id = b.user_id
        LEFT JOIN public.services s ON s.id = b.service_id
        ${whereClause}
        ORDER BY p.id DESC
    `;
}

async function findBookingPayment(bookingId, userId, isAdmin) {
    const params = [bookingId];
    let whereClause = "WHERE b.id = $1";

    if (!isAdmin) {
        whereClause += " AND b.user_id = $2";
        params.push(userId);
    }

    const result = await db.query(
        `
        SELECT
            b.id AS booking_id,
            b.total_price,
            b.status AS booking_status,
            b.user_id,
            p.id AS payment_id,
            p.payment_method,
            p.payment_status,
            p.amount,
            p.paid_at,
            p.provider,
            p.provider_reference,
            p.qr_payload,
            p.qr_url,
            p.transaction_id,
            p.webhook_payload,
            p."proof image" AS proof_image
        FROM public.bookings b
        LEFT JOIN LATERAL (
            SELECT *
            FROM public.payments
            WHERE booking_id = b.id
            ORDER BY id DESC
            LIMIT 1
        ) p ON TRUE
        ${whereClause}
        `,
        params
    );

    return result.rows[0] || null;
}

async function getPaymentView(paymentId) {
    const result = await db.query(
        buildAdminPaymentQuery("WHERE p.id = $1"),
        [paymentId]
    );

    return mapPayment(result.rows[0]);
}

// ==========================================
// BUAT QRIS (MOCK PADA TAHAP 1)
// ==========================================

router.post("/api/payments/create", verifyToken, async (req, res) => {
    const bookingId = parseId(req.body.booking_id);

    if (!bookingId) {
        return res.status(400).json({
            message: "ID booking tidak valid."
        });
    }

    const isAdmin = normalizeRole(req.user.role) === "admin";

    try {
        await expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );

        const found = await findBookingPayment(bookingId, req.user.id, isAdmin);

        if (!found || !found.payment_id) {
            return res.status(404).json({
                message: "Booking atau data pembayaran tidak ditemukan."
            });
        }

        if (normalizeStatus(found.payment_method) !== "qris") {
            return res.status(400).json({
                message: "Metode pembayaran booking ini bukan QRIS."
            });
        }

        if (isPaid(found.payment_status)) {
            return res.json({
                message: "Pembayaran sudah lunas.",
                alreadyPaid: true,
                payment: mapPayment(found)
            });
        }

        if (
            isExpiredPayment(found) ||
            normalizeStatus(found.payment_status) === "expired" ||
            normalizeStatus(found.booking_status) === "cancelled"
        ) {
            return res.status(410).json({
                message: "Waktu pembayaran habis. Silakan booking ulang.",
                payment: mapPayment(found)
            });
        }

        const amount = Number(found.total_price || found.amount || 0);

        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({
                message: "Nominal pembayaran tidak valid."
            });
        }

        const reference =
            found.provider_reference ||
            `MOCK-${bookingId}-${Date.now()}`;

        const qr = buildQr(bookingId, amount, reference);

        const updated = await db.query(
            `
            UPDATE public.payments
            SET
                provider = 'mock',
                provider_reference = $2,
                qr_payload = $3,
                qr_url = $4,
                payment_status = 'pending',
                webhook_payload = COALESCE(webhook_payload, '{}'::jsonb) ||
                    CASE
                        WHEN $5::boolean THEN '{}'::jsonb
                        ELSE jsonb_build_object('qr_created_at', NOW()::text)
                    END
            WHERE id = $1
            RETURNING *
            `,
            [
                found.payment_id,
                qr.reference,
                qr.payload,
                qr.url,
                Boolean(qrCreatedAt(found))
            ]
        );

        return res.json({
            message: "QRIS mock berhasil dibuat.",
            payment: {
                ...mapPayment(updated.rows[0]),
                booking_id: bookingId
            }
        });
    } catch (error) {
        console.error("Gagal membuat QRIS:", error.message);

        return res.status(500).json({
            message: "Gagal membuat QRIS."
        });
    }
});

// ==========================================
// SIMULASI PEMBAYARAN (ADMIN)
// ==========================================

router.post("/api/payments/simulate-paid", verifyToken, verifyAdmin, async (req, res) => {
    const bookingId = parseId(req.body.booking_id);
    const paymentId = parseId(req.body.payment_id);

    if (!bookingId && !paymentId) {
        return res.status(400).json({
            message: "Berikan ID booking atau ID pembayaran."
        });
    }

    try {
        await expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );

        let query =
            "SELECT p.id, p.payment_status, p.webhook_payload, " +
            "b.id AS booking_id, b.status AS booking_status, b.user_id " +
            "FROM public.payments p " +
            "INNER JOIN public.bookings b ON b.id = p.booking_id WHERE ";
        const params = [];

        if (paymentId) {
            query += "p.id = $1";
            params.push(paymentId);
        } else {
            query += "p.booking_id = $1";
            params.push(bookingId);
        }

        query += " ORDER BY p.id DESC LIMIT 1";

        const found = await db.query(query, params);

        if (found.rowCount === 0) {
            return res.status(404).json({
                message: "Data pembayaran tidak ditemukan."
            });
        }

        const payment = found.rows[0];

        if (isPaid(payment.payment_status)) {
            return res.json({
                message: "Pembayaran sudah lunas.",
                alreadyPaid: true,
                payment: await getPaymentView(payment.id)
            });
        }

        if (
            isProtectedRow(payment) ||
            isExpiredPayment(payment) ||
            normalizeStatus(payment.payment_status) === "expired" ||
            normalizeStatus(payment.booking_status) === "cancelled"
        ) {
            return res.status(410).json({
                message: "Waktu pembayaran habis. Pesanan dibatalkan otomatis.",
                payment: await getPaymentView(payment.id)
            });
        }

        const transactionId =
            String(req.body.transaction_id || `SIM-${payment.id}-${Date.now()}`)
                .trim()
                .slice(0, 100);

        await db.query(
            `
            UPDATE public.payments
            SET
                payment_status = 'paid',
                paid_at = NOW(),
                transaction_id = $2,
                webhook_payload = COALESCE(webhook_payload, '{}'::jsonb) ||
                    jsonb_build_object(
                        'source', 'mock'::text,
                        'simulated_by', $3::text,
                        'simulated_at', NOW()::text
                    )
            WHERE id = $1
            `,
            [payment.id, transactionId, req.user.id]
        );

        return res.json({
            message: "Pembayaran berhasil disimulasikan lunas.",
            payment: await getPaymentView(payment.id)
        });
    } catch (error) {
        console.error("Gagal simulasi pembayaran:", error.message);

        return res.status(500).json({
            message: "Gagal menyimulasikan pembayaran."
        });
    }
});

// ==========================================
// CEK STATUS PEMBAYARAN CUSTOMER
// ==========================================

router.get("/api/payments/status/:bookingId", verifyToken, async (req, res) => {
    const bookingId = parseId(req.params.bookingId);

    if (!bookingId) {
        return res.status(400).json({
            message: "ID booking tidak valid."
        });
    }

    const isAdmin = normalizeRole(req.user.role) === "admin";

    try {
        await expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );

        const found = await findBookingPayment(bookingId, req.user.id, isAdmin);

        if (!found || !found.payment_id) {
            return res.status(404).json({
                message: "Data pembayaran tidak ditemukan."
            });
        }

        return res.json({
            message: "Status pembayaran berhasil diambil.",
            payment: mapPayment(found)
        });
    } catch (error) {
        console.error("Gagal mengambil status pembayaran:", error.message);

        return res.status(500).json({
            message: "Gagal mengambil status pembayaran."
        });
    }
});

// ==========================================
// DAFTAR PEMBAYARAN ADMIN
// ==========================================

router.get("/api/admin/payments", verifyToken, verifyAdmin, async (req, res) => {
    try {
        await expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );

        const result = await db.query(buildAdminPaymentQuery(""));

        return res.json({
            message: "Data pembayaran berhasil diambil.",
            payments: result.rows.map(row => ({
                ...mapPayment(row),
                total_price: Number(row.total_price || 0),
                booking_date: row.booking_date,
                booking_status: row.booking_status,
                customer_name: row.customer_name,
                customer_email: row.customer_email,
                customer_phone: row.customer_phone,
                service_name: row.service_name
            }))
        });
    } catch (error) {
        console.error("Gagal mengambil data pembayaran:", error.message);

        return res.status(500).json({
            message: "Gagal mengambil data pembayaran."
        });
    }
});

// ==========================================
// UBAH STATUS PEMBAYARAN (ADMIN)
// ==========================================

router.patch("/api/admin/payments/:id/status", verifyToken, verifyAdmin, async (req, res) => {
    const paymentId = parseId(req.params.id);
    const requested = normalizeStatus(req.body.status);
    const allowed = ["pending", "paid", "rejected", "refunded"];

    if (!paymentId) {
        return res.status(400).json({
            message: "ID pembayaran tidak valid."
        });
    }

    if (!allowed.includes(requested)) {
        return res.status(400).json({
            message: "Status pembayaran tidak valid."
        });
    }

    try {
        await expirePendingQrisPayments().catch(error =>
            console.error("Gagal cek kedaluwarsa QRIS:", error.message)
        );

        const check = await db.query(
            `
            SELECT
                p.id,
                p.payment_status,
                p.webhook_payload,
                b.id AS booking_id,
                b.status AS booking_status,
                b.user_id
            FROM public.payments p
            INNER JOIN public.bookings b ON b.id = p.booking_id
            WHERE p.id = $1
            `,
            [paymentId]
        );

        if (check.rowCount === 0) {
            return res.status(404).json({
                message: "Data pembayaran tidak ditemukan."
            });
        }

        const payment = check.rows[0];

        if (
            requested === "paid" &&
            (isProtectedRow(payment) ||
                isExpiredPayment(payment) ||
                normalizeStatus(payment.payment_status) === "expired" ||
                normalizeStatus(payment.booking_status) === "cancelled")
        ) {
            return res.status(410).json({
                message: "Waktu pembayaran habis. Pesanan dibatalkan otomatis."
            });
        }

        await db.query(
            `
            UPDATE public.payments
            SET
                payment_status = $2::text,
                paid_at = CASE WHEN $2::text = 'paid' THEN NOW() ELSE NULL END
            WHERE id = $1
            `,
            [paymentId, requested]
        );

        return res.json({
            message: "Status pembayaran berhasil diperbarui.",
            payment: await getPaymentView(paymentId)
        });
    } catch (error) {
        console.error("Gagal mengubah status pembayaran:", error.message);

        return res.status(500).json({
            message: "Gagal mengubah status pembayaran."
        });
    }
});

module.exports = router;
