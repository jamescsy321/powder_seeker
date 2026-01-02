import { useState } from 'react';

const resortData: Record<string, string[]> = {
  hokkaido: ['二世谷 (Niseko)', '留壽都 (Rusutsu)', '富良野 (Furano)', '星野 TOMAMU'],
  nagano: ['白馬八方尾根 (Hakuba)', '野澤溫泉 (Nozawa)', '志賀高原 (Shiga Kogen)'],
  niigata: ['苗場 (Naeba)', '湯澤高原 (Yuzawa)', '妙高杉之原'],
  tohoku: ['藏王溫泉 (Zao)', '安比高原 (Appi Kogen)']
};

const WeatherSearch = () => {
  const [region, setRegion] = useState('');
  const [resort, setResort] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ temp: string; snowDepth: number } | null>(null);

  const handleSearch = () => {
    if (!resort) {
      alert('請先選擇區域與雪場');
      return;
    }

    setLoading(true);
    setResult(null);

    // 模擬 API 調用
    setTimeout(() => {
      setResult({
        temp: (Math.random() * -15).toFixed(1),
        snowDepth: Math.floor(Math.random() * 300) + 50
      });
      setLoading(false);
    }, 800);
  };

  return (
    <section id="weather-search" className="weather-section">
      <div className="container">
        <div className="weather-header">
          <span className="section-tag">Live Status</span>
          <h2>即時雪山氣候區</h2>
          <p>掌握降雪量與低溫動向，選擇最適合的出發時刻。</p>
        </div>
        
        <div className="weather-search-box">
          <select value={region} onChange={(e) => { setRegion(e.target.value); setResort(''); }}>
            <option value="">選擇區域</option>
            <option value="hokkaido">北海道 (Hokkaido)</option>
            <option value="nagano">長野縣 (Nagano)</option>
            <option value="niigata">新潟縣 (Niigata)</option>
            <option value="tohoku">東北地區 (Tohoku)</option>
          </select>

          <select value={resort} onChange={(e) => setResort(e.target.value)}>
            <option value="">{region ? '請選擇滑雪場...' : '請先選擇區域...'}</option>
            {region && resortData[region]?.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>

          <button className="btn-search" onClick={handleSearch}>查看詳細預報</button>
        </div>

        <div id="weather-result-container">
          {loading && <div style={{ textAlign: 'center', width: '100%', padding: '2rem' }}>正在讀取即時衛星資料...</div>}
          
          {result && (
            <>
              <div className="weather-card">
                <span className="card-tag">Current Condition</span>
                <h3>{resort}</h3>
                <div className="weather-temp">{result.temp}°C</div>
                <p style={{ color: 'var(--primary)', fontWeight: 700 }}>狀態：持續降雪中</p>
              </div>
              <div className="weather-card">
                <span className="card-tag">Snow Depth</span>
                <h3>積雪深度</h3>
                <div className="weather-temp">{result.snowDepth} cm</div>
                <p>本日新增：+15 cm</p>
              </div>
              <div className="weather-center" style={{ gridColumn: '1 / -1', marginTop: '1rem', textAlign: 'center' }}>
                <button className="btn-primary" style={{ padding: '0.8rem 2rem' }}>查看完整週報</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default WeatherSearch;
