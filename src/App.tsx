import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WeatherSearch from './components/WeatherSearch';
import Resorts from './components/Resorts';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <Header onLoginClick={() => setIsLoginOpen(true)} />
      
      <main>
        <Hero />
        <WeatherSearch />
        <Resorts />
      </main>

      <Footer />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </>
  );
}

export default App;
