import './Footer.css';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-main">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="logo-icon">🎂</span>
                                <span className="logo-text">Happy <span className="text-gradient">Birthday</span></span>
                            </div>
                            <p className="footer-tagline">
                                Platform terbaik untuk merayakan momen spesial bersama orang-orang tercinta.
                            </p>
                            <div className="footer-socials">
                                <a href="#" className="social-link">📧</a>
                                <a href="#" className="social-link">📱</a>
                                <a href="#" className="social-link">🌐</a>
                                <a href="#" className="social-link">📸</a>
                            </div>
                        </div>

                        <div className="footer-links-group">
                            <div className="footer-links">
                                <h4>MENU</h4>
                                <a href="#home">Beranda</a>
                                <a href="#stats">Statistik</a>
                                <a href="#memories">Kenangan</a>
                                <a href="#wishes">Ucapan</a>
                            </div>

                            <div className="footer-links">
                                <h4>RESOURCES</h4>
                                <a href="#">Tentang Kami</a>
                                <a href="#">Bantuan</a>
                                <a href="#">Kebijakan Privasi</a>
                                <a href="#">Syarat & Ketentuan</a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© {currentYear} Happy Birthday • Made with 💝 for Hafizh Maulidan</p>
                        <p className="footer-version">Build v1.0.0</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
