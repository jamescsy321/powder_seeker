const resorts = [
  {
    name: '二世谷安努普利',
    region: 'Hokkaido',
    tag: 'Hokkaido',
    desc: '以世界級的粉雪著稱，適合所有程度的滑雪者。',
    img: 'https://images.unsplash.com/photo-1551698618-1fed5d97530d?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: '白馬八方尾根',
    region: 'Nagano',
    tag: 'Nagano',
    desc: '1998冬奧會場，擁有廣闊的雪道與壯麗山景。',
    img: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: '苗場滑雪場',
    region: 'Niigata',
    tag: 'Niigata',
    desc: '交通便利且設施完善，深受家庭與年輕人喜愛。',
    img: 'https://images.unsplash.com/photo-1520113526514-44561b39512d?auto=format&fit=crop&w=800&q=80'
  }
];

const Resorts = () => {
  return (
    <section id="resorts" className="featured-resorts">
      <div className="container">
        <div className="weather-header">
          <span className="section-tag">Premium Collection</span>
          <h2>本季推薦滑雪場</h2>
        </div>
        
        <div className="resort-grid">
          {resorts.map(resort => (
            <article key={resort.name} className="resort-card">
              <img src={resort.img} alt={resort.name} />
              <div className="card-overlay">
                <span className="card-tag">{resort.tag}</span>
                <h3>{resort.name}</h3>
                <p>{resort.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resorts;
