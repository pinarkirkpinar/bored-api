const BASE_URL = "https://bored-api.appbrewery.com/random";

const typeSelect = document.getElementById('typeSelect');
const refreshBtn = document.getElementById('refreshBtn');
const loadingBox = document.getElementById('loadingBox');
const errorBox = document.getElementById('errorBox');
const activityCard = document.getElementById('activityCard');
const detailBtn = document.getElementById('detailBtn');
const extraDetails = document.getElementById('extraDetails');
const historyList = document.getElementById('historyList');

async function fetchActivity() {
    try {
        errorBox.classList.add('hidden');
        activityCard.classList.add('hidden');
        loadingBox.classList.remove('hidden');

        let url = BASE_URL;
       
        if (typeSelect.value) {
            url = `https://bored-api.appbrewery.com/filter?type=${typeSelect.value}`;
        }

        const response = await fetch(url);
        
        if (!response.ok) throw new Error("API bağlantısı kurulamadı.");

        let data = await response.json();

       
        if (Array.isArray(data)) {
            data = data[Math.floor(Math.random() * data.length)];
        }

        showActivity(data);

    } catch (err) {
        errorBox.innerText = "Hata: Veri çekilemedi. Lütfen internetinizi kontrol edin.";
        errorBox.classList.remove('hidden');
    } finally {
        loadingBox.classList.add('hidden');
    }
}

function showActivity(data) {
    
    document.getElementById('cardActivity').innerText = data.activity;
    document.getElementById('cardType').innerText = data.type.toUpperCase();
    document.getElementById('cardParticipants').innerText = data.participants;
    
    
    document.getElementById('cardPrice').innerText = data.price === 0 ? "Ücretsiz" : "Ücretli";
    document.getElementById('detailKey').innerText = data.key;
    document.getElementById('detailLink').innerText = data.link || "Yok";

    activityCard.classList.remove('hidden');
    addToHistory(data.activity);
}

function addToHistory(text) {
    const exists = Array.from(historyList.children).some(li => li.innerText.includes(text));
    if (exists) return;

    const li = document.createElement('li');
    li.innerText = "• " + text;
    historyList.prepend(li);
    if (historyList.children.length > 5) historyList.lastElementChild.remove();
}

detailBtn.addEventListener('click', () => {
    extraDetails.classList.toggle('hidden');
    detailBtn.innerText = extraDetails.classList.contains('hidden') ? "Detayları Gizle" : "Detayları Göster";
});

refreshBtn.addEventListener('click', fetchActivity);
typeSelect.addEventListener('change', fetchActivity);

fetchActivity();