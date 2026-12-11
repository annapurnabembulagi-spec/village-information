// Sample Database of Crops
const cropsData = [
    {
        name: "Wheat (Gehu)",
        season: "Rabi",
        soil: "Loamy & Clay Loam",
        water: "Moderate (4-6 irrigations)",
        duration: "110 - 130 Days",
        fertilizer: "NPK 120:60:40 kg/hectare"
    },
    {
        name: "Paddy / Rice (Dhan)",
        season: "Kharif",
        soil: "Clayey & Alluvial Soil",
        water: "High (Standing water required)",
        duration: "120 - 150 Days",
        fertilizer: "Urea + DAP + Zinc Sulphate"
    },
    {
        name: "Tur / Pigeon Pea (Arhar)",
        season: "Kharif",
        soil: "Black Cotton & Well-drained Loam",
        water: "Low (Rainfed crop)",
        duration: "150 - 180 Days",
        fertilizer: "DAP 100 kg/hectare at sowing"
    },
    {
        name: "Soybean",
        season: "Kharif",
        soil: "Well-drained Black Soil",
        water: "Moderate",
        duration: "90 - 105 Days",
        fertilizer: "NPK 20:60:40 kg/hectare + Sulphur"
    },
    {
        name: "Jowar / Sorghum",
        season: "Rabi",
        soil: "Medium to Deep Black Soil",
        water: "Low (Drought tolerant)",
        duration: "100 - 115 Days",
        fertilizer: "NPK 80:40:40 kg/hectare"
    },
    {
        name: "Watermelon (Tarbooz)",
        season: "Zaid",
        soil: "Sandy Loam",
        water: "Regular drip irrigation",
        duration: "75 - 90 Days",
        fertilizer: "Organic Compost + Potash"
    }
];

// Sample Database of Mandi Prices
const marketData = [
    { crop: "Wheat (Lokwan)", mandi: "APMC Main Mandi", min: 2150, max: 2350, trend: "▲ +₹40" },
    { crop: "Tur (Red Gram)", mandi: "District Krishi Mandi", min: 9200, max: 9850, trend: "▲ +₹120" },
    { crop: "Soybean (Yellow)", mandi: "APMC Main Mandi", min: 4400, max: 4680, trend: "▼ -₹30" },
    { crop: "Paddy (Basmati)", mandi: "Rural Grain Market", min: 3600, max: 4100, trend: "▲ +₹75" },
    { crop: "Jowar (Maldandi)", mandi: "District Krishi Mandi", min: 3100, max: 3450, trend: "▲ +₹50" },
    { crop: "Onion (Red)", mandi: "Vegetable Sub-Mandi", min: 1400, max: 1850, trend: "▼ -₹60" }
];

// Navigation Tab Switcher
function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active-section');
        sec.classList.add('hidden-section');
    });
    document.getElementById(sectionId).classList.remove('hidden-section');
    document.getElementById(sectionId).classList.add('active-section');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Render Crop Cards
function renderCrops(list) {
    const container = document.getElementById('cropContainer');
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No matching crops found.</p>";
        return;
    }

    list.forEach((crop, index) => {
        container.innerHTML += `
            <div class="crop-card">
                <span class="tag">${crop.season} Season</span>
                <h3>${crop.name}</h3>
                <p><strong>Soil:</strong> ${crop.soil}<br><strong>Duration:</strong> ${crop.duration}</p>
                <button onclick="openModal('${crop.name}')">View Cultivation Guide</button>
            </div>
        `;
    });
}

// Filter Crops
function filterCrops() {
    const search = document.getElementById('cropSearch').value.toLowerCase();
    const season = document.getElementById('seasonFilter').value;

    const filtered = cropsData.filter(crop => {
        const matchesName = crop.name.toLowerCase().includes(search);
        const matchesSeason = (season === "All" || crop.season === season);
        return matchesName && matchesSeason;
    });

    renderCrops(filtered);
}

// Modal Logic
function openModal(cropName) {
    const crop = cropsData.find(c => c.name === cropName);
    document.getElementById('modalTitle').innerText = crop.name;
    document.getElementById('modalSeason').innerText = crop.season + " Season";
    document.getElementById('modalSoil').innerText = crop.soil;
    document.getElementById('modalWater').innerText = crop.water;
    document.getElementById('modalDuration').innerText = crop.duration;
    document.getElementById('modalFertilizer').innerText = crop.fertilizer;
    document.getElementById('cropModal').style.display = "flex";
}

function closeModal() {
    document.getElementById('cropModal').style.display = "none";
}

// Render Market Table & Calculator Dropdown
function renderMarket(list) {
    const tbody = document.getElementById('marketTableBody');
    tbody.innerHTML = "";

    list.forEach(item => {
        const trendClass = item.trend.includes('▲') ? 'trend-up' : 'trend-down';
        tbody.innerHTML += `
            <tr>
                <td><strong>${item.crop}</strong></td>
                <td>${item.mandi}</td>
                <td>₹ ${item.min}</td>
                <td>₹ ${item.max}</td>
                <td class="${trendClass}">${item.trend}</td>
            </tr>
        `;
    });
}

function filterMarket() {
    const query = document.getElementById('marketSearch').value.toLowerCase();
    const filtered = marketData.filter(item => 
        item.crop.toLowerCase().includes(query) || item.mandi.toLowerCase().includes(query)
    );
    renderMarket(filtered);
}

function populateCalculator() {
    const select = document.getElementById('calcCropSelect');
    marketData.forEach(item => {
        const avgPrice = Math.round((item.min + item.max) / 2);
        select.innerHTML += `<option value="${avgPrice}">${item.crop} (Avg: ₹${avgPrice}/Q)</option>`;
    });
}

function calculateEarnings() {
    const rate = document.getElementById('calcCropSelect').value;
    const qty = document.getElementById('calcQty').value;
    const total = rate * qty;
    document.getElementById('calcResult').innerHTML = `Estimated Value: <strong>₹ ${total.toLocaleString('en-IN')}</strong>`;
}

// Initialize Portal on Load
window.onload = function() {
    renderCrops(cropsData);
    renderMarket(marketData);
    populateCalculator();
};