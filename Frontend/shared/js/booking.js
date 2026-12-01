// =========================
// DATA RUANGAN BOOKING
// =========================

let rooms = [
    {
        name: "Kamar Tidur",
        icon: "🛏",
        desc: "Ruang Istirahat & Pribadi",
        meta: "Ganti sprei & debu sudut",
        label: "Prioritas #1",
        prices: [50000, 80000, 120000],
        time: "45–90 menit",
        details: [
            "Sapu, pel, lap meja, lap furnitur, bersihkan debu, rapikan tempat tidur, area sekitar tempat tidur, tempat sampah, sudut mudah dijangkau.",
            "Semua Basic + vacuum seluruh lantai, vacuum karpet, kaca/cermin, lemari luar, bawah furnitur mudah dijangkau, sudut/sela, kursi/sofa, detail area tempat tidur.",
            "Semua Standard + deep vacuum karpet, vacuum kasur, bantal, guling, sofa/kursi, kolong tempat tidur, sela furnitur, kusen/sela jendela, noda membandel, detail seluruh kamar."
        ]
    },
    {
        name: "Ruang Tamu",
        icon: "🛋",
        desc: "Area Utama Kunjungan Keluarga",
        meta: "Vakum sofa & karpet",
        label: "Populer",
        prices: [50000, 85000, 130000],
        time: "50–90 menit",
        details: [
            "Sapu, pel, lap meja, lap furnitur, debu, sampah, area utama.",
            "Basic + vacuum lantai, vacuum karpet, vacuum ringan sofa, kaca/cermin, sudut, detail furnitur, bawah furnitur mudah dijangkau.",
            "Standard + deep vacuum sofa/karpet, sela dan bawah sofa, detail meja/furnitur, noda membandel, seluruh sudut, area sulit dijangkau."
        ]
    },
    {
        name: "Dapur (Kitchen)",
        icon: "🍳",
        desc: "Area Persiapan Makanan",
        meta: "Pembersihan area dapur",
        label: "Detail",
        prices: [55000, 90000, 145000],
        time: "60–120 menit",
        details: [
            "Sapu, pel, lap meja dapur, lap permukaan, debu/kotoran ringan, sampah.",
            "Basic + kompor, wastafel, backsplash, kabinet luar, area sekitar peralatan, minyak ringan, sudut.",
            "Standard + deep cleaning kompor, kerak, deep cleaning wastafel, kabinet dalam yang kosong, sela kabinet, minyak membandel, belakang/bawah peralatan yang terjangkau, detail seluruh dapur."
        ]
    },
    {
        name: "Kamar Mandi",
        icon: "🚿",
        desc: "Anti Kerak & Bakteri",
        meta: "Sanitasi area kamar mandi",
        label: "Higienis",
        prices: [50000, 80000, 120000],
        time: "45–90 menit",
        details: [
            "Sapu, pel, toilet, wastafel, permukaan, sampah.",
            "Basic + sikat lantai, shower, kaca/cermin, dinding, detail toilet, noda ringan, sudut.",
            "Standard + kerak membandel, deep toilet, deep shower, deep wastafel, sela lantai, sudut sulit, detail seluruh kamar mandi."
        ]
    },
    {
        name: "Ruang Makan",
        icon: "🍽",
        desc: "Dining Room Bersih & Rapi",
        meta: "Sanitasi permukaan",
        label: "Keluarga",
        prices: [50000, 80000, 115000],
        time: "35–75 menit",
        details: [
            "Sapu & pel, lap meja makan, lap kursi, debu, sampah.",
            "Basic + vacuum lantai, kaca, furnitur, sudut, area bawah meja mudah dijangkau.",
            "Standard + vacuum karpet, kursi/sofa, kolong meja, sela furnitur, detail rak, seluruh area, area sulit."
        ]
    },
    {
        name: "Ruang Kerja (Home Office)",
        icon: "💻",
        desc: "Fokus Bersih Bebas Debu",
        meta: "Pembersihan area kerja",
        label: "Fokus",
        prices: [50000, 80000, 115000],
        time: "35–75 menit",
        details: [
            "Sapu & pel, lap meja kerja, debu, lap furnitur, sampah, area utama.",
            "Basic + vacuum lantai, kursi, kaca, rak luar, sudut, detail meja/furnitur.",
            "Standard + vacuum karpet, kursi/sofa, kolong meja, sela furnitur, detail rak, seluruh area kerja, area sulit."
        ]
    },
    {
        name: "Ruang Belajar",
        icon: "📚",
        desc: "Kenyamanan Belajar Anak",
        meta: "Area belajar bersih",
        label: "Produktif",
        prices: [50000, 80000, 115000],
        time: "35–75 menit",
        details: [
            "Sapu & pel, lap meja, debu, lap furnitur, sampah.",
            "Basic + vacuum lantai, rak luar, kursi, kaca, sudut, detail furnitur.",
            "Standard + vacuum karpet, kursi, detail rak, sela furnitur, kolong meja, area sulit."
        ]
    },
    {
        name: "Ruang Laundry",
        icon: "🧺",
        desc: "Area Mesin Cuci & Penjemuran",
        meta: "Area mesin cuci",
        label: "Utilitas",
        prices: [50000, 80000, 115000],
        time: "35–75 menit",
        details: [
            "Sapu & pel, lap permukaan, debu, sampah.",
            "Basic + lap mesin cuci luar, wastafel, vacuum, sudut, area sekitar peralatan.",
            "Standard + detail mesin cuci, bawah mesin, sela mesin, kerak, detail lantai/sudut/area sulit."
        ]
    },
    {
        name: "Teras Rumah",
        icon: "🏡",
        desc: "Area Outdoor Depan & Belakang",
        meta: "Pembersihan area luar",
        label: "Eksterior",
        prices: [50000, 70000, 100000],
        time: "30–60 menit",
        details: [
            "Menyapu, mengepel, lap permukaan, debu/kotoran ringan, sampah.",
            "Basic + pintu, kaca, furnitur, sudut.",
            "Standard + detail lantai, noda membandel, sela-sela, sudut, area sulit."
        ]
    },
    {
        name: "Garasi / Carport",
        icon: "🚗",
        desc: "Area Parkir Kendaraan",
        meta: "Pembersihan area parkir",
        label: "Eksterior",
        prices: [50000, 80000, 115000],
        time: "40–75 menit",
        details: [
            "Menyapu, mengepel area sesuai, debu, area utama, sampah ringan.",
            "Basic + detail lantai, sudut, lap permukaan, noda ringan, area bawah mudah dijangkau.",
            "Standard + detail lantai, bercak/noda membandel, sudut, sela, area sulit."
        ]
    },
    {
        name: "Gudang Penyimpanan",
        icon: "📦",
        desc: "Storage & Barang Koleksi",
        meta: "Pembersihan rak dan sudut",
        label: "Penyimpanan",
        prices: [55000, 90000, 140000],
        time: "45–90 menit",
        details: [
            "Menyapu, mengepel, debu, sampah ringan, area utama mudah dijangkau.",
            "Basic + vacuum, rak, sudut, permukaan, area yang mudah terlewat.",
            "Standard + detail rak, vacuum sela, area sulit, debu/kotoran berat, detail lantai/sudut."
        ]
    }
];

// ID sementara mengikuti urutan layanan di database.
// Nanti diganti dengan id asli dari GET /api/services.
const fallbackRoomIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

rooms.forEach((room, index) => {
    room.id = fallbackRoomIds[index];
});

const packageNames = ["Basic Cleaning","Standard Cleaning","Deep Cleaning"];
const durations = ["35–45 menit","45–75 menit","60–120 menit"];

// =========================
// FOTO SETIAP RUANGAN
// =========================

const roomImages = {
    "Kamar Tidur": "../images/1. Kamar Tidur.png",
    "Ruang Tamu": "../images/2. Ruang Tamu.png",
    "Dapur (Kitchen)": "../images/3. Dapur.png",
    "Kamar Mandi": "../images/4. Kamar Mandi.png",
    "Ruang Makan": "../images/5. Ruang Makan.png",
    "Ruang Kerja (Home Office)": "../images/6. Ruang Kerja.png",
    "Ruang Belajar": "../images/7. Ruang Belajar.png",
    "Ruang Laundry": "../images/8. Ruang laundry.png",
    "Teras Rumah": "../images/9. Teras.png",
    "Garasi / Carport": "../images/10. Garasi Carport.png",
    "Gudang Penyimpanan": "../images/11. Gudang.png"
};

let currentStep = 0;
let selectedRoom = null;
let selectedPackage = null;
let confirmedBooking = null;

// QRIS mock berlaku 10 menit. Simpan booking yang masih menunggu bayar
// supaya QR bisa ditampilkan kembali setelah halaman di-refresh.
const PENDING_BOOKING_KEY = "griyaresikPendingBooking";
let qrExpiresAt = null;
let paymentWatchTimer = null;
let paymentWatchTick = 0;
let paymentCheckBusy = false;
let paymentGuardActive = false;

// AMBIL DATA DARI HALAMAN LAYANAN
const bookingParams = new URLSearchParams(window.location.search);

let selectedServiceId = bookingParams.get("service_id");

const roomFromLayanan = bookingParams.get("room");
const packageFromLayanan = bookingParams.get("package");
const timeFromLayanan = bookingParams.get("time");

let pricesFromLayanan = null;
let detailsFromLayanan = null;

try {
    const pricesParam = bookingParams.get("prices");
    const detailsParam = bookingParams.get("details");

    pricesFromLayanan = pricesParam
        ? JSON.parse(pricesParam)
        : null;

    detailsFromLayanan = detailsParam
        ? JSON.parse(detailsParam)
        : null;
} catch (error) {
    console.error("Data paket dari Layanan tidak dapat dibaca:", error);
}

const roomGrid = document.getElementById("roomGrid");

function renderRooms() {
    roomGrid.replaceChildren();

    rooms.forEach((room, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "room-card";
    button.innerHTML = `
        <span class="room-check">✓</span>
        <span class="room-icon">${room.icon}</span>
        <h3>${room.name}</h3>
        <p>${room.desc}</p>
        <div class="room-meta">
        <span>
            <svg
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="vertical-align: -0.15em; margin-right: 0.2em;"
                aria-hidden="true"
            >
                <path d="M13 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3M18 10V7l-5-5v5h5"/>
                <path d="M6.5 7h3M6.5 10.5h7M6.5 14h5.5M6.5 17.5h3"/>
                <path d="m12 20 1-3.5 6.5-6.5a1.6 1.6 0 0 1 2.3 2.3l-6.5 6.5L12 20Zm1-3.5 2.3 2.3m2.9-7.5 2.3 2.3"/>
            </svg>${room.meta}
        </span>
        <span>${room.label}</span>
    </div>
    `;

    button.addEventListener("click", () => {
    const roomChanged = selectedRoom !== index;

    selectedRoom = index;
    selectedServiceId = room.id || selectedServiceId;

    document.querySelectorAll(".room-card").forEach(card => {
        card.classList.remove("selected");
    });

    button.classList.add("selected");

    if (roomChanged) {
        selectedPackage = null;

        document.querySelectorAll("[data-package]").forEach(card => {
            card.classList.remove("selected");
        });
    }

    updateSummary();

    const addonList = document.querySelector(".step3-addon-list");

    if (addonList) {
        addonList.innerHTML = "<p>Memuat add-on...</p>";
    }

    loadAddons(selectedServiceId);
});

    roomGrid.appendChild(button);
    });
}

renderRooms();

// PILIHAN DARI HALAMAN LAYANAN DIPAKAI SEBAGAI PRA-PILIHAN
function applyUrlSelection() {
    if (roomFromLayanan && packageFromLayanan) {

        selectedRoom = rooms.findIndex(
            room => room.name === roomFromLayanan
        );

        const validPackages = ["Basic", "Standard", "Deep"];

        if (
            selectedRoom !== -1 &&
            validPackages.includes(packageFromLayanan)
        ) {
            selectedPackage = packageFromLayanan;
            selectedServiceId =
                rooms[selectedRoom].id || selectedServiceId;

            document.querySelectorAll(".room-card").forEach((card, index) => {
                card.classList.toggle("selected", index === selectedRoom);
            });

            const packageButton = document.querySelector(
                `[data-package="${selectedPackage}"]`
            );

            if (packageButton) {
                packageButton.classList.add("selected");
            }

            currentStep = 2;

        } else {
            selectedRoom = null;
            selectedPackage = null;
            currentStep = 0;
        }

    } else {
        currentStep = 0;
    }
}

applyUrlSelection();

// AMBIL DAFTAR LAYANAN ASLI DARI DATABASE
// Dipakai saat datang dari Layanan dan saat buka booking.html langsung.
async function loadServicesForBooking() {
    try {
        const response = await fetch(
            window.API_URL + "/api/services"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data layanan.");
        }

        const result = await response.json();

        const serviceRooms = result.services.map(service => {
            const packages = ["Basic", "Standard", "Deep"].map(name =>
                service.packages.find(item => item.name === name)
            );

            const fallback =
                rooms.find(room => room.name === service.name) || {};

            return {
                id: service.id,
                name: service.name,
                icon: fallback.icon || "🧼",
                desc: service.description || fallback.desc || "",
                meta: fallback.meta || "Pembersihan ruangan",
                label: fallback.label || "Layanan",
                prices: packages.map((item, index) =>
                    item
                        ? Number(item.price)
                        : Number(fallback.prices?.[index] || 0)
                ),
                time:
                    service.packages[0]?.duration ||
                    fallback.time ||
                    "-",
                details: packages.map((item, index) =>
                    item?.description ||
                    fallback.details?.[index] ||
                    "Detail layanan belum tersedia."
                )
            };
        });

        if (serviceRooms.length) {
            rooms = serviceRooms;
        }

        renderRooms();
        applyUrlSelection();
        updateSummary();
        await loadAddons(selectedServiceId);
    } catch (error) {
        console.error("Gagal memuat layanan booking:", error);
    }
}

loadServicesForBooking();

document.querySelectorAll("[data-package]").forEach(button => {
    button.addEventListener("click", () => {
        selectedPackage = button.dataset.package;
        document.querySelectorAll("[data-package]").forEach(card => card.classList.remove("selected"));
        button.classList.add("selected");
        updateSummary();
    });
});

function rupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}


function getBasePrice() {
    if (selectedRoom === null || selectedPackage === null) return 0;

    const packageIndex = {
        Basic: 0,
        Standard: 1,
        Deep: 2
    }[selectedPackage];

    const currentRoom = rooms[selectedRoom];

    // Harga asli dari Layanan untuk paket yang sedang dipilih
    if (
        roomFromLayanan === currentRoom.name &&
        Array.isArray(pricesFromLayanan) &&
        pricesFromLayanan.length === 3
    ) {
        const servicePrice = Number(pricesFromLayanan[packageIndex]);

        if (Number.isFinite(servicePrice) && servicePrice > 0) {
            return servicePrice;
        }
    }

    return currentRoom.prices[packageIndex];
}

function getAddonTotal() {
    return [...document.querySelectorAll('input[name="addon"]:checked')]
        .reduce((sum, item) => sum + Number(item.value), 0);
}

function getAddonNames() {
    return [...document.querySelectorAll('input[name="addon"]:checked')]
        .map(item => item.dataset.name);
}

function getSelectedAddons() {
    return [...document.querySelectorAll('input[name="addon"]:checked')]
        .map(item => ({
            id: Number(item.dataset.id) || null,
            name: item.dataset.name || "",
            price: Number(item.value) || 0
        }));
}

let addonRequestId = 0;

async function loadAddons(serviceId) {
    const addonList = document.querySelector(".step3-addon-list");
    const requestId = ++addonRequestId;

    if (!addonList) return;

    if (!serviceId) {
        addonList.innerHTML =
            "<p>Pilih layanan terlebih dahulu untuk melihat add-on.</p>";
        updateSummary();
        return;
    }

    try {
        addonList.innerHTML = "<p>Memuat add-on...</p>";

        const response = await fetch(
            window.API_URL + "/api/addons"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data add-on.");
        }

        const payload = await response.json();

        if (requestId !== addonRequestId) return;

        const dataAddons = Array.isArray(payload.addons)
            ? payload.addons
            : [];

        const available = dataAddons.filter(addon =>
            Array.isArray(addon.services) &&
            addon.services.some(service =>
                Number(service.id) === Number(serviceId)
            )
        );

        addonList.replaceChildren();

        if (!available.length) {
            const empty = document.createElement("p");
            empty.textContent = "Tidak ada add-on untuk layanan ini.";
            addonList.append(empty);
            updateSummary();
            return;
        }

        available.forEach(addon => {
            const label = document.createElement("label");
            label.className = "step3-addon-card";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.name = "addon";
            checkbox.dataset.id = addon.id;
            checkbox.dataset.name = addon.name;
            checkbox.value = Number(addon.price);

            const info = document.createElement("div");
            info.className = "step3-addon-info";

            const name = document.createElement("strong");
            name.textContent = addon.name;

            const desc = document.createElement("p");
            desc.textContent =
                addon.description || "Layanan tambahan";

            info.append(name, desc);

            const price = document.createElement("div");
            price.className = "step3-addon-price";
            price.textContent = rupiah(Number(addon.price));

            label.append(checkbox, info, price);
            addonList.append(label);
        });

        updateSummary();
    } catch (error) {
        console.error("Gagal memuat add-on:", error);

        if (requestId !== addonRequestId) return;

        addonList.innerHTML = "<p>Add-on gagal dimuat.</p>";
        updateSummary();
    }
}

function getTotal() {
    return getBasePrice() + getAddonTotal();
}

// UPDATE LABEL RUANGAN TERPILIH DI STEP 2 DAN STEP 3
function updateSelectedRoomLabels() {
    const roomName = selectedRoom === null
        ? "Belum dipilih"
        : rooms[selectedRoom].name;

    document.querySelectorAll(".selected-room-label").forEach(label => {
        label.innerHTML = `
            <span style="display: inline-flex; align-items: center; gap: 5px;">
               <svg width="18" height="18" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.3"
                stroke-linecap="round" stroke-linejoin="round"
                style="flex-shrink: 0;" aria-hidden="true">
                <path d="M3 11V8a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3"/>
                <path d="M12 11V8a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3"/>
                <path d="M2 19v-5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5M2 16h20"/>
            </svg>
                <span>Ruangan: ${roomName}</span>
            </span>
            <span>•</span>
            <a href="#" class="changeRoomBtn">Ubah Ruangan</a>
        `;

        label.querySelector(".changeRoomBtn").addEventListener("click", event => {
            event.preventDefault();
            currentStep = 0;
            renderStep();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    });
}

function updateSummary() {
    updateSelectedRoomLabels();

    const roomName = selectedRoom === null
        ? "Belum dipilih"
        : rooms[selectedRoom].name;

    const selectedRoomText = document.getElementById("selectedRoomText");

    if (selectedRoomText) {
        selectedRoomText.textContent = selectedRoom === null
            ? "Pilih ruangan terlebih dahulu"
            : "Ruangan terpilih: " + roomName;
    }

    const packageIndex = { Basic: 0, Standard: 1, Deep: 2 };

    const packageName = selectedPackage
        ? packageNames[packageIndex[selectedPackage]]
        : "Belum dipilih";

    document.getElementById("sumRoom").textContent = roomName;
    document.getElementById("sumPackage").textContent = packageName;
    document.getElementById("sumAddon").textContent =
        getAddonNames().join(", ") || "Tidak ada";

    document.getElementById("sumDuration").textContent =
    selectedPackage
        ? (
            roomFromLayanan === roomName &&
            selectedPackage === packageFromLayanan &&
            timeFromLayanan
                ? timeFromLayanan
                : durations[packageIndex[selectedPackage]]
        )
        : "Belum dipilih";

document.getElementById("sumTotal").textContent = rupiah(getTotal());

// SINKRONISASI RINCIAN PESANAN STEP 5
const finalSubtotal = document.getElementById("finalSubtotal");
const finalGrandTotal = document.getElementById("finalGrandTotal");
const finalOrderItems = document.getElementById("finalOrderItems");

const subtotal = getTotal();

if (finalSubtotal) {
    finalSubtotal.textContent = rupiah(subtotal);
}

if (finalGrandTotal) {
    finalGrandTotal.textContent = rupiah(subtotal);
}

if (finalOrderItems) {
    finalOrderItems.replaceChildren();

    if (
        selectedRoom !== null &&
        selectedRoom >= 0 &&
        rooms[selectedRoom] &&
        selectedPackage
    ) {
        const packageIndex = {
            Basic: 0,
            Standard: 1,
            Deep: 2
        }[selectedPackage];

        const orderLine = document.createElement("div");
        orderLine.className = "final-order-line";

        const roomName = document.createElement("span");
        roomName.textContent = "1x " + rooms[selectedRoom].name;

        const packageName = document.createElement("strong");
        packageName.textContent = packageNames[packageIndex];

        orderLine.append(roomName, packageName);
        finalOrderItems.appendChild(orderLine);

        getAddonNames().forEach(addon => {
            const addonLine = document.createElement("div");
            addonLine.className = "final-order-line addon";

            const addonName = document.createElement("span");
            addonName.textContent = "+ " + addon;

            const addonBadge = document.createElement("strong");
            addonBadge.textContent = "Add-on";

            addonLine.append(addonName, addonBadge);
            finalOrderItems.appendChild(addonLine);
        });

    } else {
        const emptyLine = document.createElement("div");
        emptyLine.className = "final-order-empty";
        emptyLine.textContent =
            "Pilih ruangan dan paket terlebih dahulu.";

        finalOrderItems.appendChild(emptyLine);
    }
}

    const notesInput = document.getElementById("notes");
    const sumNotes = document.getElementById("sumNotes");

    if (sumNotes) {
    sumNotes.textContent = notesInput
        ? notesInput.value.trim() || "Belum ada instruksi khusus"
        : "Belum ada instruksi khusus";
    }

    // UPDATE RINCIAN RUANGAN SAAT INI
const detailRoomNow = document.getElementById("detailRoomNow");
const detailPackageNow = document.getElementById("detailPackageNow");
const detailDurationNow = document.getElementById("detailDurationNow");
const detailBasePriceNow = document.getElementById("detailBasePriceNow");
const detailAddonPriceNow = document.getElementById("detailAddonPriceNow");
const detailSubtotalNow = document.getElementById("detailSubtotalNow");

if (detailRoomNow) {
    detailRoomNow.textContent = roomName;
}

// UPDATE FOTO RUANGAN STEP 3
const detailRoomImage = document.getElementById("detailRoomImage");

if (detailRoomImage && selectedRoom !== null) {
    const currentRoomName = rooms[selectedRoom].name;

    detailRoomImage.src = roomImages[currentRoomName];
    detailRoomImage.alt = "Foto " + currentRoomName;
}

if (detailPackageNow) {
    detailPackageNow.textContent = packageName;
}

if (detailDurationNow) {
    detailDurationNow.textContent =
        document.getElementById("sumDuration").textContent;
}

if (detailBasePriceNow) {
    detailBasePriceNow.textContent = rupiah(getBasePrice());
}

if (detailAddonPriceNow) {
    detailAddonPriceNow.textContent = rupiah(getAddonTotal());
}

if (detailSubtotalNow) {
    detailSubtotalNow.textContent = rupiah(getTotal());
}

    if (selectedRoom !== null) {
        const currentRoom = rooms[selectedRoom];

        let currentPrices = currentRoom.prices;
        let currentDetails = currentRoom.details;

        if (
            roomFromLayanan === currentRoom.name &&
            Array.isArray(pricesFromLayanan) &&
            pricesFromLayanan.length === 3
        ) {
            currentPrices = pricesFromLayanan;
        }

        if (
            roomFromLayanan === currentRoom.name &&
            Array.isArray(detailsFromLayanan) &&
            detailsFromLayanan.length === 3
        ) {
            currentDetails = detailsFromLayanan;
        }

        document.getElementById("priceBasic").textContent = rupiah(currentPrices[0]);
        document.getElementById("priceStandard").textContent = rupiah(currentPrices[1]);
        document.getElementById("priceDeep").textContent = rupiah(currentPrices[2]);

        const detailBasic = document.getElementById("detailBasic");
        const detailStandard = document.getElementById("detailStandard");
        const detailDeep = document.getElementById("detailDeep");

        [detailBasic, detailStandard, detailDeep].forEach((container, index) => {
    if (!container) return;

    const items = String(currentDetails[index] ?? "")
        .split(/[;\n]+|,\s*/)
        .map(item => item.trim())
        .filter(Boolean);

    container.replaceChildren(...items.map(item => {
        const line = document.createElement("span");
        line.textContent = item;
        return line;
       }));
});
    }
}

// LISTENER ADD-ON DINAMIS
document.addEventListener("change", event => {
    if (
        event.target.matches('input[name="addon"]') ||
        event.target.matches("#notes")
    ) {
        updateSummary();
    }
});

const notesInput = document.getElementById("notes");

if (notesInput) {
    notesInput.addEventListener("input", updateSummary);
}

const stepTitles = [
    "Pilih Ruangan yang Ingin Dibersihkan",
    "Pilih Jenis Pembersihan",
    "Tambahkan Layanan dan Catatan",
    "Periksa Ringkasan Pesanan",
    "Alamat dan Biodata Pelanggan"
];

const stepDescriptions = [
    "Pilih satu ruangan yang ingin Anda jadwalkan pembersihannya. Anda dapat menambahkan ruangan lain setelah langkah ini dengan rekomendasi formula ramah lingkungan.",
    "Tentukan paket sesuai kebutuhan dan tingkat kebersihan yang diinginkan.",
    "Pilih layanan tambahan bila dibutuhkan dan tuliskan instruksi khusus.",
    "Periksa ruangan, paket, tambahan layanan, serta total estimasi.",
    "Lengkapi informasi kontak, alamat, dan jadwal untuk menyelesaikan reservasi."
];

const stepEyebrows = [
    "▣ TAHAP 01 — RUANG UTAMA",
    "▣ TAHAP 02 — JENIS PEMBERSIHAN",
    "▣ TAHAP 03 — ADD-ON & CATATAN",
    "▣ TAHAP 04 — RINGKASAN PESANAN",
    "▣ TAHAP 05 — DATA PELANGGAN"
];

function renderStep() {
    document.querySelectorAll(".booking-step").forEach((section, index) => {
        section.classList.toggle("active", index === currentStep);
    });

    document.querySelectorAll(".progress-step").forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
        step.classList.toggle("done", index < currentStep);
        step.querySelector(".step-number").textContent = index < currentStep ? "✓" : index + 1;
    });

    document.getElementById("stepLabel").textContent = `Langkah ${currentStep + 1} dari 5`;
    document.getElementById("stepTitle").textContent = stepTitles[currentStep];
    document.getElementById("stepDescription").textContent = stepDescriptions[currentStep];
    document.getElementById("eyebrow").textContent = stepEyebrows[currentStep];

    // Tampilkan kartu sesuai langkah booking
    document.getElementById("cleaningImageCard").style.display =
    currentStep === 0 ? "flex" : "none";

    document.getElementById("hospitalCard").style.display =
    currentStep === 1 ? "flex" : "none";
    
const selectionInfo = document.querySelector(
    ".navigation-buttons .selection-info"
);

if (selectionInfo) {
    selectionInfo.style.display =
        currentStep === 0 ? "flex" : "none";
}

// SEMBUNYIKAN NAVIGASI DEFAULT KHUSUS STEP 5
const navigationButtons = document.querySelector(
    ".navigation-buttons"
);

if (navigationButtons) {
    navigationButtons.style.display =
        currentStep === 4 ? "none" : "flex";
}

const backBtn = document.getElementById("backBtn");

if (backBtn) {
    backBtn.style.display =
        currentStep > 0 ? "inline-block" : "none";
}

    const bookingNextLabel =
    currentStep === 3 ? "Lanjut: Alamat &amp; Biodata" :
    currentStep === 2 ? "Lanjut: Ringkasan &amp; Total" :
    currentStep === 1 ? "Lanjut: Add-on &amp; Catatan" :
    "Lanjut: Pilih Jenis Pembersihan";

    document.getElementById("nextBtn").innerHTML = currentStep === 4
    ? "Konfirmasi Booking ✓"
    : `<span class="booking-nav-label">
        <span>${bookingNextLabel}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15m-6-6 6 6-6 6"/>
        </svg>
    </span>`;

    const selectedRoomLabel = document.getElementById("selectedRoomLabel");
 
const standardCard = document.querySelector(".standard-card");

    if (standardCard) {
    standardCard.style.display = currentStep === 0 ? "flex" : "none";
        }

    updateSummary();
}

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", async () => {
    // Validasi pilihan ruangan pada langkah pertama
    if (currentStep === 0 && selectedRoom === null) {
        alert("Pilih ruangan terlebih dahulu, ya!");
        return;
    }

    // Validasi pilihan paket pada langkah kedua
    if (currentStep === 1 && selectedPackage === null) {
        alert("Pilih jenis pembersihan terlebih dahulu, ya!");
        return;
    }

    // Proses konfirmasi booking pada langkah kelima
    if (currentStep === 4) {
    if (
        selectedRoom === null ||
        !["Basic", "Standard", "Deep"].includes(selectedPackage)
    ) {
        alert("Silakan lengkapi pilihan ruangan dan paket terlebih dahulu.");
        currentStep = selectedRoom === null ? 0 : 1;
        renderStep();
        return;
    }

    const form = document.getElementById("bookingForm");

    if (!form || !form.reportValidity()) return;
        const phoneInput = document.getElementById("finalCustomerPhone");
        const phoneNumber = phoneInput.value.trim().replace(/\D/g, "").replace(/^0/, "");

        if (!/^8\d{8,12}$/.test(phoneNumber)) {
            alert("Masukkan nomor WhatsApp Indonesia yang valid, tanpa +62.");
            phoneInput.focus();
            return;
        }

        const district = document.getElementById("district");
        const region = document.getElementById("region");
        const selectedDistrict = district.options[district.selectedIndex];

        if (!district.value || !selectedDistrict.dataset.zone || !region.value.trim()) {
            alert("Pilih kecamatan yang terlayani agar wilayah terisi otomatis.");
            district.focus();
            return;
        }

const selectedPayment = document.querySelector(
    'input[name="paymentMethod"]:checked'
);

if (!selectedBookingDate) {
    alert("Silakan pilih tanggal kunjungan terlebih dahulu.");
    return;
}

if (selectedBookingDate < getLocalDateValue(new Date())) {
    alert("Tanggal kunjungan tidak boleh di masa lalu.");
    return;
}

updateAvailableSessions();

const validSelectedTime = document.querySelector(
    'input[name="session_time"]:checked:not(:disabled)'
);

if (!validSelectedTime) {
    alert("Pilih sesi jam yang masih tersedia.");
    return;
}

if (!selectedPayment) {
    alert("Silakan pilih metode pembayaran.");
    return;
}

        const booking = {
            id: null,
            customerName: document.getElementById("finalCustomerName").value.trim(),
            phone: "+62" + phoneNumber,
            email: document.getElementById("finalCustomerEmail").value.trim(),
            propertyType: document.querySelector('input[name="propertyType"]:checked')?.value || "",
            landmark: document.getElementById("landmark").value.trim(),
            region: document.getElementById("region").value,
            district: document.getElementById("district").value,
            address: [
                document.getElementById("address").value.trim(),
                document.getElementById("district").value,
                document.getElementById("region").value,
                "Surabaya",
                "Jawa Timur"
            ].filter(Boolean).join(", "),
            room: rooms[selectedRoom].name,
            package: selectedPackage,
            addons: getAddonNames(),
            addonItems: getSelectedAddons(),

            duration: document.getElementById("sumDuration").textContent,

            serviceDescription: rooms[selectedRoom].details[
                { Basic: 0, Standard: 1, Deep: 2 }[selectedPackage]
            ],
            notes: document.getElementById("notes").value.trim(),
            date: selectedBookingDate,
            time: validSelectedTime.value,
            payment: selectedPayment.value,
            basePrice: getBasePrice(),
            addonTotal: getAddonTotal(),
            subtotal: getTotal(),
            price: getTotal(),
            status: "Menunggu Konfirmasi Admin"
        };

        try {
            if (!selectedServiceId) {
                alert("Silakan pilih layanan terlebih dahulu.");
                currentStep = 0;
                renderStep();
                return;
            }
        
            const token = sessionStorage.getItem("token");
        
            if (!token) {
                alert("Silakan login terlebih dahulu.");
                window.location.href = "login.html";
                return;
            }
        
            const response = await fetch(window.API_URL + "/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    service_id: selectedServiceId,
                
                    // PAKET YANG DIPILIH CUSTOMER
                    package_name: booking.package,
                
                    booking_date: booking.date,
                    booking_time: booking.time,
                    address: booking.address,
                
                    // Sementara tetap dikirim, nanti backend tidak akan mempercayainya
                    total_price: booking.price,
                
                    payment_method:
                        booking.payment === "QRIS"
                            ? "qris"
                            : "bank_transfer",
                
                    place_type: booking.propertyType,
                    room_count: 1,
                
                    // DATA ADD-ON
                    addons: booking.addonItems,
                    addon_total: booking.addonTotal,
                
                    // CATATAN CUSTOMER
                    notes: booking.notes
                })
            });
        
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Booking gagal disimpan.");
            }
            
            // ID booking asli dari database
            booking.id = result.booking.id;
            
            // Gunakan harga aktual dari database jika backend mengirimkannya
            if (result.booking.total_price !== undefined) {
                booking.price = Number(result.booking.total_price);
                booking.subtotal = Number(result.booking.total_price);
            }

            // QRIS dinamis dibuat setelah booking ada, supaya nominal dan
            // referensinya bisa dicocokkan dengan pembayaran masuk.
            const isQrisBooking = /qris/i.test(booking.payment || "");

            if (isQrisBooking) {
                try {
                    const qrResponse = await fetch(
                        window.API_URL + "/api/payments/create",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                            },
                            body: JSON.stringify({ booking_id: booking.id })
                        }
                    );

                    const qrResult = await qrResponse.json();

                    if (!qrResponse.ok) {
                        throw new Error(
                            qrResult.message || "QRIS gagal dibuat."
                        );
                    }

                    booking.paymentInfo = qrResult.payment;
                } catch (qrError) {
                    booking.paymentError =
                        qrError.message || "QRIS gagal dibuat.";
                }
            } else {
                // Transfer bank tidak memakai VA. Statusnya diverifikasi
                // manual oleh admin, jadi cukup simpan data pembayaran awal.
                const initialPayment = result.payment || {};

                booking.paymentInfo = {
                    id: initialPayment.id || null,
                    status: initialPayment.payment_status || "pending",
                    amount: Number(initialPayment.amount) || booking.price
                };
            }
            
            // Hasil booking tetap ditampilkan di langkah 5, termasuk QRIS.
            confirmedBooking = booking;
            showBookingConfirmation(booking, false);
            showStep5BookingResult(booking);

            // Simpan booking yang masih menunggu bayar supaya status bisa
            // dipulihkan setelah refresh. QRIS juga memakai ini untuk QR-nya.
            sessionStorage.setItem(
                PENDING_BOOKING_KEY,
                JSON.stringify(booking)
            );
        
        } catch (error) {
            console.error("Booking error:", error);
        
            alert(
                error.message || "Booking gagal disimpan ke database. Silakan coba lagi."
            );
        }

        return;
    }

    // Pindah ke langkah berikutnya
    currentStep++;
    renderStep();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {
    if (currentStep > 0) {
        currentStep--;
        renderStep();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
});

renderStep();

// Pulihkan QR booking yang masih menunggu pembayaran setelah refresh.
restorePendingBooking();

// =====================================
// STEP 5 — INTERAKSI TANGGAL, JAM, LOKASI
// =====================================

// FORMAT TANGGAL KE BAHASA INDONESIA
function formatBookingDate(dateValue) {
    if (!dateValue) return "";

    const date = new Date(dateValue + "T00:00:00");

    return date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


 // STEP 5 — PILIHAN TANGGAL KUNJUNGAN
let selectedBookingDate = "";

const finalDateOptions = document.getElementById("finalDateOptions");

function getLocalDateValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function selectBookingDate(dateValue) {
    selectedBookingDate = dateValue;

    document.querySelectorAll(".final-date-option").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.date === dateValue
        );
    });

    const customDateCard = document.querySelector(".final-date-custom");
    const customDateInput = document.getElementById("finalCustomDate");

    if (customDateCard && customDateInput) {
        const isCustomDate =
            dateValue !== "" &&
            !document.querySelector(
                `.final-date-option[data-date="${dateValue}"]`
            );

        customDateCard.classList.toggle("selected", isCustomDate);

        const customTitle = customDateCard.querySelector("strong");
const customSubtitle = customDateCard.querySelector("small");
const customIcon = customDateCard.querySelector("svg");

if (isCustomDate) {
    customDateInput.value = dateValue;

    const selectedDate = new Date(dateValue + "T12:00:00");

    customTitle.textContent = selectedDate.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short"
    });

    customSubtitle.textContent = selectedDate.toLocaleDateString("id-ID", {
        weekday: "long"
    });

    if (customIcon) customIcon.style.display = "none";

} else {
    customDateInput.value = "";

    customTitle.textContent = "Pilih Tanggal";
    customSubtitle.textContent = "Tanggal lainnya";

    if (customIcon) customIcon.style.display = "";
}
    }

    updateAvailableSessions();
    updateFinalBookingSummary();
}

function updateAvailableSessions() {
    const now = new Date();
    const today = getLocalDateValue(now);

    document.querySelectorAll('input[name="session_time"]').forEach(radio => {
        const sessionDateTime = new Date(
            `${selectedBookingDate}T${radio.value}:00`
        );

        const unavailable =
            !selectedBookingDate ||
            selectedBookingDate < today ||
            (selectedBookingDate === today && sessionDateTime <= now);

        radio.disabled = unavailable;

        if (unavailable && radio.checked) {
            radio.checked = false;
        }

        const option = radio.closest(".final-time-option");

        if (option) {
            option.style.opacity = unavailable ? "0.45" : "1";
            option.style.cursor = unavailable ? "not-allowed" : "pointer";
        }
    });
}

function renderFinalDateOptions() {
    if (!finalDateOptions) return;

    finalDateOptions.innerHTML = "";

    const today = new Date();

    for (let offset = 0; offset < 3; offset++) {
        const date = new Date(today);
        date.setDate(today.getDate() + offset);

        const dateValue = getLocalDateValue(date);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "final-date-option";
        button.dataset.date = dateValue;

        const dayLabel = offset === 0
            ? "Hari Ini"
            : offset === 1
                ? "Besok"
                : "Lusa";

        const monthLabel = date.toLocaleDateString("id-ID", {
            month: "short"
        });

        const weekdayLabel = date.toLocaleDateString("id-ID", {
            weekday: "long"
        });

        button.innerHTML = `
            <small>${dayLabel}</small>
            <strong>${date.getDate()} ${monthLabel}</strong>
            <span class="date-weekday">${weekdayLabel}</span>
        `;

        button.addEventListener("click", () => {
            selectBookingDate(dateValue);
        });

        finalDateOptions.appendChild(button);
    }

    // PILIH TANGGAL LAINNYA
    const customLabel = document.createElement("label");
    customLabel.className = "final-date-custom";

    customLabel.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2">
        <use href="#s5-calendar"></use>
    </svg>
    <strong>Pilih Tanggal</strong>
    <small>Tanggal lainnya</small>
    <input type="date" id="finalCustomDate"
           min="${getLocalDateValue(today)}">
    `;

    finalDateOptions.appendChild(customLabel);

    const customInput = document.getElementById("finalCustomDate");

    // Buka kalender bawaan browser saat kartu diklik
    customInput.addEventListener("click", () => {
        if (typeof customInput.showPicker === "function") {
            try {
                customInput.showPicker();
            } catch (error) {
                customInput.focus();
            }
        } else {
            customInput.focus();
        }
    });

    // Proses tanggal yang dipilih (kode lama)
    customInput.addEventListener("change", () => {
        if (!customInput.value) return;

        const minimumDate = getLocalDateValue(new Date());

        if (customInput.value < minimumDate) {
            alert("Tanggal kunjungan tidak boleh di masa lalu.");
            customInput.value = "";
            return;
        }

        selectBookingDate(customInput.value);
    });
}

renderFinalDateOptions();
updateAvailableSessions();

 // PILIH SESI JAM KEDATANGAN STEP 5
document.querySelectorAll('input[name="session_time"]').forEach(radio => {
    radio.addEventListener("change", () => {
        updateFinalBookingSummary();
    });
});


// =====================================
// STEP 5 — SINKRONISASI LOKASI SURABAYA
// =====================================

const districtInput = document.getElementById("district");

const regionNames = {
    Barat: "Surabaya Barat",
    Timur: "Surabaya Timur",
    Selatan: "Surabaya Selatan",
    Utara: "Surabaya Utara",
    Pusat: "Surabaya Pusat"
};

function updateDistrictLocation() {
    if (!districtInput) return;

    const selectedOption =
        districtInput.options[districtInput.selectedIndex];

    const selectedZone = selectedOption?.dataset.zone || "";
    const selectedDistrict = districtInput.value;

    const regionInput = document.getElementById("region");
    const mapDistrictLabel = document.getElementById("mapDistrictLabel");

    const regionName = regionNames[selectedZone] || "";

    // Wilayah otomatis mengikuti kecamatan
    if (regionInput) {
        regionInput.value = regionName;
    }

    // Label peta mengikuti kecamatan dan wilayah
    if (mapDistrictLabel) {
        mapDistrictLabel.textContent = selectedDistrict && regionName
            ? `${selectedDistrict}, ${regionName}`
            : "Pilih kecamatan terlebih dahulu";
    }
}

// Perbarui ketika kecamatan berubah
if (districtInput) {
    districtInput.addEventListener("change", updateDistrictLocation);
}

// Sinkronisasi pilihan awal tanpa menghapus input pengguna
updateDistrictLocation();

function updateFinalBookingSummary() {
    updateSummary();

    const finalSchedule = document.getElementById("finalScheduleSummary");
    const selectedTime = document.querySelector(
        'input[name="session_time"]:checked'
    );

    if (finalSchedule) {
        if (selectedBookingDate && selectedTime) {
            finalSchedule.textContent =
                `${formatBookingDate(selectedBookingDate)}, pukul ${selectedTime.value} WIB`;
        } else if (selectedBookingDate) {
            finalSchedule.textContent =
                formatBookingDate(selectedBookingDate) + " — pilih sesi jam";
        } else {
            finalSchedule.textContent = "Belum memilih jadwal";
        }
    }
}

// PANTAU PERUBAHAN DATA STEP 5
[
    "#finalCustomerName",
    "#finalCustomerPhone",
    "#finalCustomerEmail",
    "#landmark",
    "#district",
    "#address"

].forEach(selector => {
    const element = document.querySelector(selector);

    if (element) {
        element.addEventListener("input", () => {

            // Nomor WhatsApp hanya boleh berisi angka 0-9
            if (element.id === "finalCustomerPhone") {
                element.value = element.value.replace(/[^0-9]/g, "");
            }

            updateFinalBookingSummary();
        });

        element.addEventListener("change", updateFinalBookingSummary);
    }
});

// TOMBOL KONFIRMASI PADA SIDEBAR STEP 5
const finalConfirmBtn = document.getElementById("finalConfirmButton");

if (finalConfirmBtn) {
    finalConfirmBtn.addEventListener("click", () => {
        if (currentStep !== 4) return;

        const nextBtn = document.getElementById("nextBtn");

        if (nextBtn) {
            nextBtn.click();
        }
    });
}

// TOMBOL KEMBALI KE STEP 4 DARI SIDEBAR STEP 5
const finalBackSummaryBtn = document.getElementById(
    "finalBackSummaryButton"
);

if (finalBackSummaryBtn) {
    finalBackSummaryBtn.addEventListener("click", () => {
        if (currentStep !== 4) return;

        const backBtn = document.getElementById("backBtn");

        if (backBtn) {
            backBtn.click();
        }
    });
}

// TAMPILKAN RINGKASAN AWAL
updateFinalBookingSummary();

// TAMPILKAN DETAIL METODE PEMBAYARAN
const paymentRadios = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

const bankPaymentInfo = document.getElementById("bankPaymentInfo");
const qrisPaymentInfo = document.getElementById("qrisPaymentInfo");

function updatePaymentDetails() {
    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    const paymentValue = selectedPayment?.value || "";

    if (bankPaymentInfo) {
        bankPaymentInfo.hidden =
            paymentValue !== "Transfer Bank BCA";
    }

    if (qrisPaymentInfo) {
        qrisPaymentInfo.hidden =
            paymentValue !== "QRIS";
    }
}

paymentRadios.forEach(radio => {
    radio.addEventListener("change", updatePaymentDetails);
});

updatePaymentDetails();

// KONFIRMASI PESANAN DALAM HALAMAN BOOKING YANG SAMA
function showBookingConfirmation(booking, reveal = true) {
    const section = document.getElementById("bookingConfirmation");
    const billItems = document.getElementById("bcBillItems");

    if (billItems) billItems.replaceChildren();

    updateBookingConfirmationProgress(booking);

// Jam kedatangan mengikuti pilihan step 5.
document.getElementById("bcNextArrival").textContent =
    booking.time + " WIB";

// Metode dan nominal mengikuti pesanan aktual.
document.getElementById("bcNextPayment").textContent =
    "Periksa hasil pembersihan. " +
    "Jika sudah sesuai, konfirmasikan penyelesaian layanan. " +
    "Pembayaran dilakukan sebelum kunjungan, sehingga tidak " +
    "ada pembayaran ulang untuk layanan yang telah dibayar.";

        const set = (id, value) => {
        document.getElementById(id).textContent = value;
    };

    const money = value =>
        "Rp " + Number(value).toLocaleString("id-ID");

    function row(target, label, amount) {
        const item = document.createElement("div");
        item.className = "bc-row";

        const name = document.createElement("span");
        name.textContent = label;

        const price = document.createElement("strong");
        price.textContent = money(amount);

        item.append(name, price);
        document.getElementById(target).appendChild(item);
    }

    set("bcName", booking.customerName);
    set(
        "bcCode",
        window.GriyaResikCode
            ? window.GriyaResikCode.format(booking.id)
            : `#${booking.id}`
    );
    set("bcPhone", booking.phone);

    set("bcStatus", "Pesanan tercatat • " + booking.status);

    // Tanggal kunjungan mengikuti pilihan customer.
const visitDate = new Date(booking.date + "T12:00:00+07:00");

const dateLabel = visitDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta"
});

// Bandingkan tanggal berdasarkan WIB.
const todayParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
}).formatToParts(new Date());

const datePart = type =>
    todayParts.find(part => part.type === type).value;

const todayValue =
    `${datePart("year")}-${datePart("month")}-${datePart("day")}`;

const dayDifference = Math.round(
    (
        Date.parse(booking.date + "T00:00:00Z") -
        Date.parse(todayValue + "T00:00:00Z")
    ) / 86400000
);

const relativeLabel = {
    0: "Hari ini",
    1: "Besok",
    2: "Lusa"
}[dayDifference];

set(
    "bcDate",
    relativeLabel ? relativeLabel + ", " + dateLabel : dateLabel
);

// Ambil tulisan rentang sesi langsung dari pilihan step 5.
const sessionInput = [
    ...document.querySelectorAll('input[name="session_time"]')
].find(input => input.value === booking.time);

const sessionLabel = sessionInput
    ?.closest(".final-time-option")
    ?.querySelector("strong")
    ?.textContent.trim();

set(
    "bcTime",
    sessionLabel
        ? "Sesi " + sessionLabel
        : "Kedatangan " + booking.time + " WIB"
);

// Jenis properti sesuai input; tidak menambahkan lantai fiktif.
set("bcProperty", booking.propertyType);

// Area singkat di kartu properti.
set(
    "bcArea",
    "Area Layanan: " +
    [booking.region, booking.district].filter(Boolean).join(" — ")
);

set("bcVisitCustomer", booking.customerName);

// Alamat lengkap pada bagian bawah.
const locationParts = [
    booking.district,
    booking.region,
    "Kota Surabaya",
    "Jawa Timur"
].filter(Boolean);

let fullAddress = booking.address.trim();

locationParts.forEach(part => {
    if (!fullAddress.toLowerCase().includes(part.toLowerCase())) {
        fullAddress += (fullAddress ? ", " : "") + part;
    }
});

set("bcAddress", fullAddress);

set(
    "bcLandmark",
    booking.landmark?.trim() || "Tidak ada patokan tambahan."
);

    set("bcTotal", money(booking.price));

const paymentMethod = booking.payment || "";
const isCod = /COD|tunai|bayar di tempat/i.test(paymentMethod);
const isQris = /qris/i.test(paymentMethod);

set(
    "bcPaymentBadge",
    isCod ? "COD Pasca Kerja" : paymentMethod
);

set(
    "bcPayment",
    isCod
        ? "Bayar di Tempat (COD)"
        : "Pembayaran " + paymentMethod
);

set(
    "bcPaymentHint",
    isCod
        ? "Inspeksi terlebih dahulu sebelum membayar"
        : "Sesuai metode pembayaran pilihan Anda"
);

set(
    "bcPaymentDescription",
    isCod
        ? "Pembayaran dilakukan di tempat setelah pemeriksaan hasil kebersihan."
        : "Ikuti instruksi pembayaran " + paymentMethod +
          " dari tim GriyaResik. Pembayaran belum diverifikasi."
);

// Tampilkan QRIS dinamis hanya untuk booking QRIS.
const qrPanel = document.getElementById("bcQrPanel");

if (qrPanel) {
    qrPanel.hidden = !isQris;

    if (isQris) {
        const info = booking.paymentInfo || {};
        const image = document.getElementById("bcQrImage");

        if (image) {
            if (info.qr_url) image.src = info.qr_url;
            else image.removeAttribute("src");
        }

        const paid =
            String(info.status || "").trim().toLowerCase() === "paid";

        set("bcQrAmount", money(booking.price));
        set("bcQrStatus", paid ? "Lunas" : "Menunggu Pembayaran");
        set(
            "bcQrFeedback",
            booking.paymentError || (info.qr_url ? "" : "QRIS belum tersedia.")
        );

        const checkButton = document.getElementById("bcCheckPayment");

        if (checkButton) {
            checkButton.onclick = async () => {
                const feedback = document.getElementById("bcQrFeedback");
                set("bcQrFeedback", "Mengecek status pembayaran...");

                try {
                    const token = sessionStorage.getItem("token");

                    const response = await fetch(
                        window.API_URL +
                            "/api/payments/status/" +
                            encodeURIComponent(booking.id),
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    const payload = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            payload.message || "Status gagal diambil."
                        );
                    }

                    const payment = payload.payment || {};
                    const nowPaid =
                        String(payment.status || "")
                            .trim()
                            .toLowerCase() === "paid";

                    set(
                        "bcQrStatus",
                        nowPaid ? "Lunas" : "Menunggu Pembayaran"
                    );
                    set(
                        "bcQrFeedback",
                        nowPaid
                            ? "Pembayaran sudah diterima."
                            : "Pembayaran belum terdeteksi."
                    );
                } catch (error) {
                    set(
                        "bcQrFeedback",
                        error.message || "Gagal mengecek status pembayaran."
                    );
                }
            };
        }
    }
}

// Status menggunakan halaman pemesanan yang sudah ada.
document.getElementById("bcTrack").href =
    "my-bookings%201.html?id=" + encodeURIComponent(booking.id);

// Pakai nomor bantuan yang sama dengan footer website.
const footerSupport = document.querySelector(
    '.footer a[href*="wa.me/"]'
);

if (footerSupport) {
    const supportUrl = new URL(footerSupport.href);

    supportUrl.searchParams.set(
        "text",
        "Halo GriyaResik, saya ingin bertanya tentang pesanan " +
        booking.id + "."
    );

    document.getElementById("bcSupport").href = supportUrl.href;
}

const itemsContainer = document.getElementById("bcItems");
itemsContainer.replaceChildren();

document.getElementById("bcBillItems").replaceChildren();

const packageName = {
    Basic: "Basic Clean",
    Standard: "Standard Clean",
    Deep: "Deep Clean"
}[booking.package] || booking.package;

// Ikon SVG, bukan emoji.
const packageIcons = {
    room: `
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M7 13v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>
        <path d="M6 12a2 2 0 0 1 2 2v1h8v-1a2 2 0 0 1 2-2v6H6Z"/>
    `,
    addon: `
        <path d="M9 3h8M13 3v4M13 5h5l2 3"/>
        <path d="M10 8h5l2 4v9H6v-9Z"/>
        <path d="M9 14h5M11.5 11.5v5"/>
        <path d="M21 10s-2 2-2 3a2 2 0 0 0 4 0c0-1-2-3-2-3Z"/>
    `,
    garage: `
        <path d="m3 9 9-6 9 6v12H3Z"/>
        <path d="M6 21V10h12v11M6 14h12M6 18h12"/>
    `,
    kitchen: `
        <rect x="4" y="3" width="16" height="18" rx="2"/>
        <path d="M4 9h16M8 6h1M15 6h1"/>
        <rect x="7" y="12" width="10" height="6" rx="1"/>
    `
};

const mainIcon = /Garasi|Carport/i.test(booking.room)
    ? packageIcons.garage
    : /Dapur/i.test(booking.room)
        ? packageIcons.kitchen
        : packageIcons.room;

function makePackageCard({
    title,
    badge,
    description,
    price,
    icon,
    addon = false,
    features = []
}) {
    const card = document.createElement("article");
    card.className = "bc-package-item" + (addon ? " is-addon" : "");

    // Kerangka tetap; data customer diisi menggunakan textContent.
    card.innerHTML = `
        <span class="bc-package-item-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">${icon}</svg>
        </span>

        <div class="bc-package-item-copy">
            <div class="bc-package-item-title">
                <h3></h3>
                <span class="bc-package-item-badge"></span>
            </div>
            <p class="bc-package-item-description"></p>
        </div>

        <strong class="bc-package-item-price"></strong>
    `;

    card.querySelector("h3").textContent = title;
    card.querySelector(".bc-package-item-badge").textContent = badge;
    card.querySelector(".bc-package-item-description").textContent =
        description;
    card.querySelector(".bc-package-item-price").textContent =
        money(price);

    if (features.length) {
        const list = document.createElement("ul");
        list.className = "bc-package-item-features";

        features.forEach(feature => {
            const item = document.createElement("li");

            item.innerHTML = `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12 4 4L19 6"/>
                </svg>
            `;

            const text = document.createElement("span");
            text.textContent = feature;

            item.appendChild(text);
            list.appendChild(item);
        });

        card.querySelector(".bc-package-item-copy").appendChild(list);
    }

    itemsContainer.appendChild(card);
}

// Kartu layanan utama mengikuti step 1–2.
makePackageCard({
    title: "1× " + booking.room,
    badge: packageName,
    description: booking.serviceDescription,
    price: booking.basePrice,
    icon: mainIcon,
    features: [
        "Formula Bio-Enzim Netral",
        "Kain Microfiber Kategori Higienis"
    ]
});

row(
    "bcBillItems",
    "Subtotal " + booking.room,
    booking.basePrice
);

// Cari deskripsi dari kartu add-on yang dipilih pada step 3.
const addonInputs = [
    ...document.querySelectorAll('input[name="addon"]')
];

const addons = Array.isArray(booking.addonItems)
    ? booking.addonItems
    : [];

addons.forEach(addon => {
    const input = addonInputs.find(
        item => item.dataset.name === addon.name
    );

    const sourceCard = input?.closest("label");
    const description = sourceCard?.querySelector("p")
        ?.textContent.trim();

    makePackageCard({
        title: "1× " + addon.name,
        badge: "Layanan Tambahan",
        description: description ||
            "Layanan tambahan sesuai pilihan pada reservasi Anda.",
        price: addon.price,
        icon: packageIcons.addon,
        addon: true
    });

    row(
        "bcBillItems",
        "Add-on " + addon.name,
        addon.price
    );
});

if (!addons.length) {
    row("bcBillItems", "Add-on: tidak ada", 0);
}

const notes = document.getElementById("bcNotes");
const noteText = booking.notes?.trim() || "";

notes.textContent = noteText ? "Instruksi khusus: " + noteText : "";
notes.hidden = !noteText;

document.getElementById("bcPackageNotes").hidden = !noteText;

    document.getElementById("bcCopy").onclick = async () => {
        const code = window.GriyaResikCode
            ? window.GriyaResikCode.format(booking.id)
            : `#${booking.id}`;

        try {
            await navigator.clipboard.writeText(code);
            set("bcFeedback", "Kode reservasi " + code + " tersalin.");
        } catch {
            set(
                "bcFeedback",
                "Salin kode ini secara manual: " + code
            );
        }
    };

        document.getElementById("bcPrint").onclick = () => {
        printBookingReceipt(booking);
    };

    if (reveal) {
        document.querySelector("main.booking-container").hidden = true;
        section.hidden = false;
        document.body.classList.add("booking-confirmed");

        window.scrollTo({ top: 0, behavior: "smooth" });
        document.getElementById("bcTitle").focus({ preventScroll: true });
    }
}

// HASIL BOOKING TETAP DI LANGKAH 5 (TERMASUK QRIS DINAMIS)
function showStep5BookingResult(booking) {
    confirmedBooking = booking;

    const result = document.getElementById("step5BookingResult");
    if (!result) return;

    const code = window.GriyaResikCode
        ? window.GriyaResikCode.format(booking.id)
        : `#${booking.id}`;

    const set = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    const money = value =>
        "Rp " + Number(value).toLocaleString("id-ID");

    set("step5BookingCode", code);

    const confirmButton = document.getElementById("finalConfirmButton");
    const backButton = document.getElementById("finalBackSummaryButton");

    if (confirmButton) confirmButton.hidden = true;
    if (backButton) backButton.hidden = true;

    result.hidden = false;

    const track = document.getElementById("step5Track");

    if (track) {
        track.href =
            "my-bookings%201.html?id=" + encodeURIComponent(booking.id);
    }

    const copyButton = document.getElementById("step5CopyCode");

    if (copyButton) {
        copyButton.onclick = async () => {
            try {
                await navigator.clipboard.writeText(code);
                set("step5CopyFeedback", "Kode reservasi " + code + " tersalin.");
            } catch {
                set(
                    "step5CopyFeedback",
                    "Salin kode ini secara manual: " + code
                );
            }
        };
    }

    const receiptButton = document.getElementById("step5Receipt");

    if (receiptButton) {
        // Bukti cetak/PDF baru tersedia setelah pembayaran lunas.
        receiptButton.hidden = true;
        receiptButton.style.display = "none";
        receiptButton.onclick = () => printBookingReceipt(confirmedBooking);
    }

    const detailButton = document.getElementById("step5ViewConfirmation");

    if (detailButton) {
        detailButton.onclick = () => showBookingConfirmation(confirmedBooking);
    }

    // QRIS dinamis menggantikan placeholder di panel pembayaran langkah 5.
    setupPaymentDisplay(booking);

    // Metode pembayaran dikunci supaya pilihan tidak menyembunyikan QR.
    paymentRadios.forEach(radio => {
        radio.disabled = true;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// =====================================
// QRIS: HITUNG MUNDUR, CEK STATUS, KUNCI HALAMAN
// =====================================

function isPaymentPaid(status) {
    return [
        "paid",
        "success",
        "successful",
        "completed",
        "lunas"
    ].includes(String(status || "").trim().toLowerCase());
}

function isPaymentExpired(payment) {
    if (!payment) return false;

    return (
        payment.expired === true ||
        String(payment.status || "").trim().toLowerCase() === "expired"
    );
}

function setPaymentText(id, value) {
    const element = document.getElementById(id);

    if (element) element.textContent = value;
}

function updateReceiptVisibility(paid) {
    const receiptButton = document.getElementById("step5Receipt");

    if (!receiptButton) return;

    receiptButton.hidden = !paid;
    receiptButton.style.display = paid ? "" : "none";
    receiptButton.disabled = !window.GriyaResikReceipt;
}

function setPaymentGuard(active) {
    paymentGuardActive = Boolean(active);
}

function paymentGuardShouldBlock() {
    return paymentGuardActive && !window.__GRIYA_SKIP_PAYMENT_GUARD__;
}

function updateQrTimer(expiresAt) {
    const timer = document.getElementById("qrisPaymentTimer");

    if (!timer) return;

    if (!expiresAt) {
        timer.textContent = "";
        timer.removeAttribute("data-expired");
        return;
    }

    const remaining = new Date(expiresAt).getTime() - Date.now();

    if (!Number.isFinite(remaining)) {
        timer.textContent = "";
        return;
    }

    if (remaining <= 0) {
        timer.textContent = "Waktu pembayaran habis.";
        timer.setAttribute("data-expired", "true");
        return;
    }

    timer.removeAttribute("data-expired");

    const seconds = Math.ceil(remaining / 1000);
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;

    timer.textContent =
        "Sisa waktu pembayaran " +
        String(minutes).padStart(2, "0") +
        ":" +
        String(rest).padStart(2, "0");
}

function stopPaymentWatch() {
    if (paymentWatchTimer) clearInterval(paymentWatchTimer);

    paymentWatchTimer = null;
}

function applyPaymentStatus(booking, payment, options = {}) {
    if (payment) {
        booking.paymentInfo = { ...(booking.paymentInfo || {}), ...payment };

        if (payment.expires_at) qrExpiresAt = payment.expires_at;
    }

    const info = booking.paymentInfo || {};
    const paid = isPaymentPaid(info.status);
    const expired = isPaymentExpired(info);
    const isQris = /qris/i.test(booking.payment || "");

    // Bukti cetak/PDF dipakai sebagai bukti pembayaran, jadi baru muncul
    // setelah status lunas. Berlaku untuk QRIS dan transfer bank.
    updateReceiptVisibility(paid);

    setPaymentText(
        "qrisPaymentAmount",
        "Rp " + Number(booking.price).toLocaleString("id-ID")
    );

    setPaymentText(
        "qrisPaymentStatus",
        paid ? "Lunas" : expired ? "Kedaluwarsa" : "Menunggu Pembayaran"
    );

    const image = document.getElementById("qrisPaymentImage");

    if (image) {
        image.hidden = expired || !isQris;

        if (isQris && info.qr_url) image.src = info.qr_url;
        else image.removeAttribute("src");
    }

    if (booking.paymentError) {
        setPaymentText("qrisPaymentFeedback", booking.paymentError);
    } else if (paid) {
        setPaymentText("qrisPaymentFeedback", "Pembayaran sudah diterima.");
    } else if (expired) {
        setPaymentText(
            "qrisPaymentFeedback",
            "Waktu habis. Pesanan dibatalkan otomatis. Silakan booking ulang."
        );
    } else if (options.message !== undefined) {
        setPaymentText("qrisPaymentFeedback", options.message);
    }

    const checkButton = document.getElementById("qrisPaymentCheck");

    if (checkButton) checkButton.hidden = paid || expired || !isQris;

    updateQrTimer(isQris ? (info.expires_at || qrExpiresAt) : null);

    if (paid || expired) {
        stopPaymentWatch();
        setPaymentGuard(false);
        sessionStorage.removeItem(PENDING_BOOKING_KEY);
    } else {
        // Hanya QRIS yang dikunci karena QR bisa hilang saat pindah halaman.
        setPaymentGuard(isQris);
    }
}

async function checkPaymentStatus(booking, manual = false) {
    if (paymentCheckBusy) return;

    paymentCheckBusy = true;

    if (manual) {
        setPaymentText("qrisPaymentFeedback", "Mengecek status pembayaran...");
    }

    try {
        const token = sessionStorage.getItem("token");
        const response = await fetch(
            window.API_URL +
                "/api/payments/status/" +
                encodeURIComponent(booking.id),
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Status gagal diambil.");
        }

        const payment = payload.payment || {};
        applyPaymentStatus(booking, payment);

        if (
            manual &&
            !isPaymentPaid(payment.status) &&
            !isPaymentExpired(payment)
        ) {
            setPaymentText(
                "qrisPaymentFeedback",
                "Pembayaran belum terdeteksi."
            );
        }
    } catch (error) {
        setPaymentText(
            "qrisPaymentFeedback",
            error.message || "Gagal mengecek status pembayaran."
        );
    } finally {
        paymentCheckBusy = false;
    }
}

function startPaymentWatch(booking) {
    stopPaymentWatch();

    const info = booking.paymentInfo || {};

    if (isPaymentPaid(info.status) || isPaymentExpired(info)) return;

    paymentWatchTick = 0;

    paymentWatchTimer = setInterval(() => {
        updateQrTimer(qrExpiresAt);

        paymentWatchTick += 1;

        if (paymentWatchTick % 5 === 0) {
            checkPaymentStatus(booking, false);
        }
    }, 1000);
}

function setupPaymentDisplay(booking) {
    const isQris = /qris/i.test(booking.payment || "");
    const info = booking.paymentInfo || {};
    const placeholder = document.getElementById("qrisPaymentPlaceholder");
    const qrResult = document.getElementById("qrisPaymentResult");

    if (placeholder) placeholder.hidden = true;

    if (!qrResult) return;

    // Panel QR hanya untuk QRIS, tetapi status pembayaran tetap dipantau
    // untuk transfer bank agar tombol bukti muncul setelah admin verifikasi.
    qrResult.hidden = !isQris;
    qrExpiresAt = isQris ? (info.expires_at || null) : null;

    applyPaymentStatus(booking, info, {
        message: isQris && !info.qr_url ? "QRIS belum tersedia." : undefined
    });

    const checkButton = document.getElementById("qrisPaymentCheck");

    if (checkButton) {
        checkButton.onclick = () => checkPaymentStatus(booking, true);
    }

    startPaymentWatch(booking);
}

async function restorePendingBooking() {
    // Booking yang menunggu bayar disimpan supaya QR/status bisa dipulihkan.
    const raw = sessionStorage.getItem(PENDING_BOOKING_KEY);

    if (!raw) return;

    let saved;

    try {
        saved = JSON.parse(raw);
    } catch {
        sessionStorage.removeItem(PENDING_BOOKING_KEY);
        return;
    }

    const token = sessionStorage.getItem("token");

    if (!token || !saved.id) return;

    try {
        let response = await fetch(
            window.API_URL +
                "/api/payments/status/" +
                encodeURIComponent(saved.id),
            { headers: { Authorization: `Bearer ${token}` } }
        );

        let payload = await response.json();

        // QR dibuat ulang hanya untuk QRIS. Transfer bank memakai status
        // pembayaran yang sudah ada, tanpa membuat VA/QRS baru.
        if (
            !response.ok &&
            response.status === 404 &&
            /qris/i.test(saved.payment || "")
        ) {
            response = await fetch(window.API_URL + "/api/payments/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ booking_id: saved.id })
            });

            payload = await response.json();
        }

        if (!response.ok) {
            throw new Error(payload.message || "QRIS belum tersedia.");
        }

        const payment = payload.payment || {};
        const restored = {
            ...saved,
            id: saved.id,
            price: Number(saved.price) || Number(payment.amount) || 0,
            payment: saved.payment || "QRIS",
            paymentInfo: payment,
            addonItems: Array.isArray(saved.addonItems) ? saved.addonItems : [],
            notes: saved.notes || ""
        };

        confirmedBooking = restored;
        currentStep = 4;
        renderStep();
        showStep5BookingResult(restored);
        paymentRadios.forEach(radio => {
            radio.disabled = true;
        });
    } catch (error) {
        console.warn("Pembayaran belum dapat dipulihkan:", error.message);
    }
}

const LEAVE_PAYMENT_CONFIRMATION =
    "Pembayaran QRIS belum selesai. Tetap tinggalkan halaman?";

window.addEventListener("beforeunload", event => {
    if (!paymentGuardShouldBlock()) return;

    event.preventDefault();
    event.returnValue = "";
});

document.addEventListener(
    "click",
    event => {
        if (!paymentGuardShouldBlock()) return;

        const link = event.target.closest
            ? event.target.closest("a[href]")
            : null;

        if (!link) return;
        if (link.target && link.target !== "_self") return;

        const href = link.getAttribute("href") || "";

        if (!href || href.charAt(0) === "#") return;

        const url = new URL(link.href, window.location.href);

        if (url.origin !== window.location.origin) return;
        if (
            url.pathname === window.location.pathname &&
            url.search === window.location.search
        ) {
            return;
        }

        if (!window.confirm(LEAVE_PAYMENT_CONFIRMATION)) {
            event.preventDefault();
            event.stopPropagation();
        }
    },
    true
);

// Enter pada form mengikuti proses konfirmasi yang sama.
document.getElementById("bookingForm").addEventListener("submit", event => {
    event.preventDefault();

    if (currentStep === 4) {
        document.getElementById("nextBtn").click();
    }
});

// ISI PROGRES KONFIRMASI DARI DATA BOOKING
function updateBookingConfirmationProgress(booking) {
    const setText = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    };

    // Pilihan ruangan dari step 1.
    setText(
        "bcProgressRoom",
        "1 " + booking.room
    );

    // Pilihan paket dari step 2.
    const packageLabels = {
        Basic: "Basic Clean",
        Standard: "Standard Clean",
        Deep: "Deep Clean"
    };

    setText(
        "bcProgressPackage",
        packageLabels[booking.package] || booking.package
    );

    // Semua tambahan yang benar-benar dipilih pada step 3.
    const addonNames = Array.isArray(booking.addonItems)
        ? booking.addonItems.map(item => item.name)
        : Array.isArray(booking.addons)
            ? booking.addons
            : [];

    const addonDescription = addonNames.length
        ? addonNames.join(", ")
        : "Tanpa layanan tambahan";

    setText(
        "bcProgressAddon",
        booking.notes?.trim()
            ? addonDescription + " • Catatan ditambahkan"
            : addonDescription
    );

    // Tahap ringkasan sudah dilewati sebelum booking disimpan.
    setText(
        "bcProgressSummary",
        "Ringkasan selesai"
    );

    // Status aktual pesanan.
    setText(
        "bcProgressStatus",
        booking.status || "Menunggu konfirmasi"
    );
}

// CETAK BUKTI RESERVASI
function printBookingReceipt(booking) {
    if (!window.GriyaResikReceipt) {
        console.warn("Modul bukti reservasi tidak tersedia.");
        return;
    }

    window.GriyaResikReceipt.preview(booking);
}

// TEMPEL DATA PROFIL KE KONTAK BOOKING
// ==========================================
(() => {
  "use strict";

  function initializeProfilePaste() {
    const name = document.getElementById(
      "finalCustomerName"
    );

    const email = document.getElementById(
      "finalCustomerEmail"
    );

    const phone = document.getElementById(
      "finalCustomerPhone"
    );

    const status = document.getElementById(
      "profilePasteStatus"
    );

    if (!name || !email || !phone) return;

    function say(message, error = false) {
      if (!status) {
        if (error) alert(message);
        return;
      }

      status.textContent = message;
      status.style.color = error
        ? "#a84c43"
        : "#193e2f";
    }

    [name, email, phone].forEach(input => {
      input.addEventListener("paste", event => {
        const raw =
          event.clipboardData?.getData("text/plain") || "";

        let data;

        try {
          data = JSON.parse(raw);
        } catch {
          // Teks biasa tetap ditempel seperti biasanya.
          return;
        }

        if (
          !data ||
          typeof data !== "object" ||
          data.format !== "griyaresik-profile"
        ) {
          return;
        }

        event.preventDefault();

        const validText = value =>
          typeof value === "string" &&
          !!value.trim();

        if (
          data.version !== 1 ||
          !validText(data.name) ||
          !validText(data.email) ||
          !validText(data.phone)
        ) {
          say(
            "Data profil tidak lengkap. Salin ulang dari halaman Pengaturan Akun.",
            true
          );
          return;
        }

        const profileName = data.name.trim();
        const profileEmail = data.email.trim();

        let digits = data.phone.replace(
          /[^0-9]/g,
          ""
        );

        // Booking sudah menampilkan awalan +62.
        if (digits.startsWith("62")) {
          digits = digits.slice(2);
        } else if (digits.startsWith("0")) {
          digits = digits.slice(1);
        }

        const emailCheck = document.createElement("input");
        emailCheck.type = "email";
        emailCheck.required = true;
        emailCheck.value = profileEmail;

        if (
          profileName.length > 120 ||
          profileEmail.length > 254 ||
          !emailCheck.checkValidity() ||
          !/^8\d{8,12}$/.test(digits)
        ) {
          say(
            "Data profil tidak valid. Periksa nama, email, dan nomor telepon di Pengaturan Akun, lalu salin ulang.",
            true
          );
          return;
        }

        const fields = [
          [name, profileName],
          [email, profileEmail],
          [phone, digits]
        ];

        fields.forEach(([field, value]) => {
          field.value = value;
          field.setCustomValidity("");

          field.dispatchEvent(
            new Event("input", { bubbles: true })
          );

          field.dispatchEvent(
            new Event("change", { bubbles: true })
          );
        });

        say(
          "Data profil berhasil ditempel. Nama, email, dan nomor WhatsApp sudah terisi."
        );
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeProfilePaste,
      { once: true }
    );
  } else {
    initializeProfilePaste();
  }
})();

(() => {
    const mapElement = document.getElementById("bookingMap");
    const status = document.getElementById("bookingMapStatus");

    if (!mapElement || !status) return;

    function initializeMap() {
    observer.disconnect();
    addressInput.removeEventListener("focus", initializeMap);

        if (!window.L) {
            status.textContent = "Leaflet gagal dimuat. Coba muat ulang halaman.";
            return;
        }

        const map = L.map(mapElement, { scrollWheelZoom: false })
            .setView([-7.2575, 112.7521], 12);

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        const marker = L.marker(map.getCenter(), {
            draggable: true,
            title: "Pin lokasi booking"
        });

        map.on("click", event => {
            marker.setLatLng(event.latlng).addTo(map);
            status.textContent = "Geser pin kalau titiknya perlu disesuaikan.";
        });

        marker.on("dragend", () => {
            status.textContent = "Pin sudah disesuaikan di peta.";
        });

        const address = document.getElementById("address");
const district = document.getElementById("district");

const cache = new Map();
let lastRequest = 0;

let searching = false;

address.addEventListener("keydown", async event => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;

    event.preventDefault();
    if (event.repeat || searching) return;
    const place = address.value.trim();
    const area = district.value;

    if (!area || !place) {
        status.textContent = "Pilih kecamatan dan isi nama jalan atau tempat umum.";
        return;
    }

   const street = place
    .replace(/^(?:jl\.?|jalan)\s+/i, "")
    .split(/\s+(?:no\.?|nomor)\s*\d|[,\r\n]/i)[0]
    .trim();

    if (!street) {
        status.textContent = "Isi nama jalan, lalu tekan Enter.";
        return;
    }

const query = `${street}, ${area}, Surabaya, Jawa Timur`;
    searching = true;
    status.textContent = "Mencari lokasi…";

    try {
        if (!cache.has(query)) {
            const wait = Math.max(0, 1100 - (Date.now() - lastRequest));
            await new Promise(resolve => setTimeout(resolve, wait));

            const params = new URLSearchParams({
                q: query,
                format: "jsonv2",
                countrycodes: "id",
                viewbox: "112.55,-7.15,112.95,-7.40",
                bounded: "1",
                limit: "1"
            });

            lastRequest = Date.now();
            const response = await fetch(
                "https://nominatim.openstreetmap.org/search?" + params
            );

            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            cache.set(query, await response.json());
        }

        if (address.value.trim() !== place || district.value !== area) {
            status.textContent = "Alamat berubah. Tekan Enter di kolom alamat untuk mencari lagi.";
            return;
        }

        const [result] = cache.get(query);
        if (!result) {
            status.textContent = "Lokasi belum ditemukan. Coba nama jalan atau klik peta untuk menaruh pin.";
            return;
        }

        const point = [Number(result.lat), Number(result.lon)];
        marker.setLatLng(point).addTo(map);
        map.setView(point, 17);
        status.textContent = "Cek hasilnya. Geser pin kalau titiknya kurang pas.";
    } catch {
        status.textContent = "Pencarian gagal. Coba lagi atau taruh pin lewat peta.";
    } finally {
        searching = false;
    }
});

status.textContent = "Isi alamat, lalu tekan Enter untuk mencari jalan di peta.";
       }

    const addressInput = document.getElementById("address");
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) initializeMap();
    });

    addressInput.addEventListener("focus", initializeMap);
    observer.observe(mapElement);
})();