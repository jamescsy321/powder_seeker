import { useState, useEffect } from 'react';

const Header = ({ onLoginClick }: { onLoginClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        <a href="#" className="logo">POWDER<span>SEEKER</span></a>
        <nav className="main-nav">
          <ul>
            <li><a href="#weather-search">天氣預報</a></li>
            <li><a href="#resorts">精選雪場</a></li>
            <li><a href="#packages">套裝行程</a></li>
            <li><a href="#community">教練預約</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <button className="btn-login" onClick={onLoginClick}>會員登入</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
