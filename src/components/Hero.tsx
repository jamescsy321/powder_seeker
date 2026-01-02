const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <span className="section-tag">Welcome to Winter</span>
        <h1>追尋日本<br />極致粉雪</h1>
        <p>橫跨北海道至長野，為你精選日本最具魅力的滑雪點。從新手的第一堂課到粉雪狂熱者的探索，我們為你準備好了一切。</p>
        <div className="hero-btns">
          <a href="#weather-search" className="btn-primary">即時雪況查詢</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
