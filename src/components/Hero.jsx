import { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
    const targetDate = new Date('2026-01-01T00:00:00').getTime();
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    function calculateTimeLeft() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((difference % (1000 * 60)) / 1000)
        };
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const tags = ['🎂 Ulang Tahun', '🎉 Perayaan', '❤️ Sayang', '✨ Spesial', '🎁 Hadiah', '📸 Kenangan'];

    return (
        <section className="hero" id="home">
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Selamat Ulang Tahun
                        <br />
                        <span className="text-gradient">Hafizh Maulidan</span>
                    </h1>
                    <p className="hero-subtitle">
                        Merayakan hari istimewa yang penuh kebahagiaan dan cinta. Mari kita
                        sambut momen spesial ini dengan penuh suka cita dan doa terbaik untuk
                        perjalanan hidupmu yang menakjubkan ke depannya! 🎂✨
                    </p>

                    <div className="hero-search-box">
                        <div className="search-input-wrapper">
                            <span className="search-icon">✉️</span>
                            <input
                                type="text"
                                placeholder="Tulis ucapan terbaikmu di sini..."
                                className="search-input"
                            />
                        </div>
                        <button className="btn btn-primary search-btn">
                            Kirim Ucapan
                        </button>
                    </div>

                    <div className="hero-tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="hero-tag">{tag}</span>
                        ))}
                    </div>

                    <div className="countdown-inline">
                        <span className="countdown-label-text">Menuju 1 Januari 2026:</span>
                        <div className="countdown-items">
                            <span className="countdown-chip">{timeLeft.days} Hari</span>
                            <span className="countdown-chip">{timeLeft.hours} Jam</span>
                            <span className="countdown-chip">{timeLeft.minutes} Menit</span>
                            <span className="countdown-chip accent">{timeLeft.seconds} Detik</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
