// 1. O'zgaruvchilar va Ma'lumotlarni saqlash (Load)
let score = parseFloat(localStorage.getItem('relax_score')) || 0;
let level = parseInt(localStorage.getItem('relax_level')) || 1;
let profitPerHour = parseFloat(localStorage.getItem('relax_profit')) || 0;
let finixLvl = parseInt(localStorage.getItem('relax_finixLvl')) || 0;
let lastVisit = localStorage.getItem('relax_lastVisit') || Date.now();

// 100 ta takrorlanmas Promo kodlar
const promoArray = ["R1X9a2", "L0p3Q7", "F5n4X8", "B2m9V1", "K7s5Z3", "D8j2H6", "G4k1L9", "A0p5S2", "W3e7R4", "T9y1U6", "I2o8P5", "S4d7F1", "G9h3J2", "K5l0Z7", "X1c4V8", "B6n2M9", "Q3w7E4", "R8t1Y5", "U0i6O2", "P4a9S7", "D1f5G3", "H8j2K6", "L4z0X7", "C1v9B5", "N3m7Q4", "W8e1R5", "T2y9U4", "I0o6P3", "A7s4D1", "F9g3H2", "J5k0L7", "Z1x4C8", "V6b2N9", "M3q7W4", "E8r1T5", "Y2u9I4", "O0p6A3", "S7d4F1", "G9h3J2", "K5l0Z7", "X1c4V8", "B6n2M9", "Q3w7E4", "R8t1Y5", "U0i6O2", "P4a9S7", "D1f5G3", "H8j2K6", "L4z0X7", "C1v9B5", "N3m7Q4", "W8e1R5", "T2y9U4", "I0o6P3", "A7s4D1", "F9g3H2", "J5k0L7", "Z1x4C8", "V6b2N9", "M3q7W4", "E8r1T5", "Y2u9I4", "O0p6A3", "S7d4F1", "G9h3J2", "K5l0Z7", "X1c4V8", "B6n2M9", "Q3w7E4", "R8t1Y5", "U0i6O2", "P4a9S7", "D1f5G3", "H8j2K6", "L4z0X7", "C1v9B5", "N3m7Q4", "W8e1R5", "T2y9U4", "I0o6P3", "A7s4D1", "F9g3H2", "J5k0L7", "Z1x4C8", "V6b2N9", "M3q7W4", "E8r1T5", "Y2u9I4", "O0p6A3", "S7d4F1"];

// 2. Tanga bosish funksiyasi
function tapCoin(e) {
    score++;
    checkLevel();
    saveData();
    updateUI();
    createFloatingText(e.clientX, e.clientY);
}

// 3. Murakkab Daraja (Level) tizimi
function checkLevel() {
    let oldLvl = level;
    
    if (score < 1000) level = 1;
    else if (score < 2000) level = 2;
    else if (score < 3000) level = 3;
    else if (score < 4000) level = 4;
    else if (score < 5000) level = 5; // 1-5 gacha 1000 tadan
    else if (score < 10000) level = 6; // 6-level uchun 10000
    else if (score < 13000) level = 7;
    else if (score < 16000) level = 8;
    else if (score < 19000) level = 9;
    else if (score < 22000) level = 10; // 6-10 gacha 3000 tadan
    else if (score < 27000) level = 11; // 11-dan 5000 tadan oshadi
    else if (score < 32000) level = 12;
    else if (score < 37000) level = 13;
    else if (score < 42000) level = 14;
    else if (score < 47000) level = 15;
    else if (score < 52000) level = 16;
    else if (score < 57000) level = 17;
    else if (score < 62000) level = 18;
    else if (score < 67000) level = 19;
    else if (score >= 77000) level = 20; // 19-dan 20-ga 10 000 tanga

    if (oldLvl !== level) updateCoinVisuals();
}

// 4. Mining va 3 soatlik cheklov (Offline Mining)
function handleMining() {
    let now = Date.now();
    let diffInSeconds = Math.floor((now - lastVisit) / 1000);
    let maxSeconds = 3 * 60 * 60; // 3 soat = 10800 soniya

    if (profitPerHour > 0 && diffInSeconds > 0) {
        let miningTime = Math.min(diffInSeconds, maxSeconds);
        let earned = (profitPerHour / 3600) * miningTime;
        score += earned;
        
        if (diffInSeconds > maxSeconds) {
            alert("3 soatlik mining limiti to'ldi. Foyda: " + Math.floor(earned));
        }
    }
    lastVisit = now;
    saveData();
}

// 5. Promo kod tizimi
function checkPromo() {
    let code = document.getElementById('promo-input').value;
    
    if (code === "FiNiX2010") {
        score = 5000100;
        level = 20;
        alert("MAXFIY KOD! Level 20 va 5M tanga berildi!");
    } else if (promoArray.includes(code)) {
        score += 300;
        alert("300 tanga qo'shildi!");
        // Ishlatilgan kodni o'chirish (ixtiyoriy)
        let index = promoArray.indexOf(code);
        promoArray.splice(index, 1);
    } else {
        alert("Xato kod!");
    }
    checkLevel();
    updateUI();
    saveData();
}

// 6. FiNiX Karta (Mining)
function buyFinix() {
    let costs = [1000, 2500, 4500, 7000];
    let profits = [20, 20, 19, 18];
    let nextCost = costs[finixLvl] || (7000 + (finixLvl * 2000));
    
    if (score >= nextCost) {
        score -= nextCost;
        profitPerHour += (profits[finixLvl] || 15);
        finixLvl++;
        updateUI();
        saveData();
    } else {
        alert("Mablag' yetarli emas!");
    }
}

// 7. UI Yangilash va Vizual effektlar
function updateUI() {
    document.getElementById('score').innerText = Math.floor(score);
    document.getElementById('current-level').innerText = level;
    document.getElementById('profit-per-hour').innerText = profitPerHour;
    document.getElementById('f-lvl').innerText = finixLvl;
    
    let costs = [1000, 2500, 4500, 7000];
    document.getElementById('f-btn').innerText = `Ochish: ${costs[finixLvl] || 'Max'} 💰`;
}

function updateCoinVisuals() {
    const coin = document.getElementById('coin');
    coin.className = 'coin-btn'; // Klassni tozalash
    
    if (level >= 10 && level < 15) coin.classList.add('lvl-red');
    if (level >= 15 && level < 19) coin.classList.add('lvl-green');
    if (level >= 19 && level < 20) coin.classList.add('lvl-blue');
    if (level === 20) coin.classList.add('lvl-rainbow');
}

function createFloatingText(x, y) {
    const text = document.createElement('div');
    text.innerText = '+1';
    text.className = 'floating-text';
    text.style.left = x + 'px';
    text.style.top = y + 'px';
    document.body.appendChild(text);
    setTimeout(() => text.remove(), 800);
}

// 8. Ma'lumotlarni saqlash
function saveData() {
    localStorage.setItem('relax_score', score);
    localStorage.setItem('relax_level', level);
    localStorage.setItem('relax_profit', profitPerHour);
    localStorage.setItem('relax_finixLvl', finixLvl);
    localStorage.setItem('relax_lastVisit', Date.now());
}

// 9. Sahifa yuklanganda ishga tushadi
window.onload = function() {
    handleMining();
    updateUI();
    updateCoinVisuals();
    
    // Har soniyada mining (agar 3 soat o'tmagan bo'lsa)
    setInterval(() => {
        if (profitPerHour > 0) {
            score += (profitPerHour / 3600);
            updateUI();
            // Har 10 soniyada vaqtni saqlab turish
            if (Math.floor(score) % 5 === 0) saveData(); 
        }
    }, 1000);
};

// Bo'limlarni ko'rsatish funksiyasi
function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById(id + '-section').style.display = 'flex';
}