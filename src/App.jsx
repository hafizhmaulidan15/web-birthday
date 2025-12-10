import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Qualities from './components/Qualities';
import Memories from './components/Memories';
import Wishes from './components/Wishes';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Create confetti on load
    const createConfetti = () => {
      const colors = ['#2563eb', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'];
      const confettiCount = 30;

      for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
          const confetti = document.createElement('div');
          confetti.className = 'confetti';
          confetti.style.left = Math.random() * 100 + '%';
          confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
          confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
          confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

          document.body.appendChild(confetti);

          setTimeout(() => {
            confetti.remove();
          }, 5000);
        }, i * 80);
      }
    };

    createConfetti();
  }, []);

  return (
    <div className="App">
      {/* Background Shapes */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Stats />
        <Qualities />
        <Memories />
        <Wishes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
