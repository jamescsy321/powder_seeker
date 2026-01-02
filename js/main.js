document.addEventListener('DOMContentLoaded', () => {
    // 1. 導覽列滾動效果
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. 登入彈窗邏輯
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');

    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    closeModal.addEventListener('click', () => {
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 3. 天氣查詢連動邏輯
    const regionSelect = document.getElementById('region-select');
    const resortSelect = document.getElementById('resort-select');
    const searchBtn = document.getElementById('searchWeatherBtn');
    const resultContainer = document.getElementById('weather-result-container');

    const resortData = {
        hokkaido: ['二世谷 (Niseko)', '留壽都 (Rusutsu)', '富良野 (Furano)', '星野 TOMAMU'],
        nagano: ['白馬八方尾根 (Hakuba)', '野澤溫泉 (Nozawa)', '志賀高原 (Shiga Kogen)'],
        niigata: ['苗場 (Naeba)', '湯澤高原 (Yuzawa)', '妙高杉之原'],
        tohoku: ['藏王溫泉 (Zao)', '安比高原 (Appi Kogen)']
    };

    regionSelect.addEventListener('change', (e) => {
        const selectedRegion = e.target.value;
        resortSelect.innerHTML = '<option value="">請選擇滑雪場...</option>';
        
        if (selectedRegion && resortData[selectedRegion]) {
            resortData[selectedRegion].forEach(resort => {
                const option = document.createElement('option');
                option.value = resort;
                option.textContent = resort;
                resortSelect.appendChild(option);
            });
        }
    });

    searchBtn.addEventListener('click', () => {
        const resort = resortSelect.value;
        if (!resort) {
            alert('請先選擇區域與雪場');
            return;
        }

        // 模擬載入動畫
        resultContainer.innerHTML = '<div style="text-align:center; width:100%; padding: 2rem;">正在讀取即時衛星資料...</div>';

        setTimeout(() => {
            // 隨機生成天氣數據進行模擬
            const temp = (Math.random() * -15).toFixed(1);
            const snowDepth = Math.floor(Math.random() * 300) + 50;
            const wind = Math.floor(Math.random() * 20) + 5;

            resultContainer.innerHTML = `
                <div class="weather-card">
                    <span class="card-tag">Current Condition</span>
                    <h3>${resort}</h3>
                    <div class="weather-temp">${temp}°C</div>
                    <p style="color:var(--primary); font-weight:700;">狀態：持續降雪中</p>
                </div>
                <div class="weather-card">
                    <span class="card-tag">Snow Depth</span>
                    <h3>積雪深度</h3>
                    <div class="weather-temp">${snowDepth} cm</div>
                    <p>本日新增：+15 cm</p>
                </div>
                <div class="weather-center" style="grid-column: 1 / -1; margin-top: 1rem;">
                    <button class="btn-primary" style="padding: 0.8rem 2rem;">查看完整週報</button>
                </div>
            `;
        }, 800);
    });
});
