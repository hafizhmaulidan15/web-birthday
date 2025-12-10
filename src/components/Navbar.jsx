import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <a href="#" className="navbar-logo">
                    <span className="logo-icon">🎂</span>
                    <span className="logo-text">Happy <span className="text-gradient">Birthday</span></span>
                </a>

                <ul className="navbar-menu">
                    <li><a href="#home">Beranda</a></li>
                    <li><a href="#stats">Statistik</a></li>
                    <li><a href="#memories">Kenangan</a></li>
                    <li><a href="#wishes" className="nav-active">Ucapan</a></li>
                </ul>

                <button className="btn btn-primary navbar-btn">
                    🎉 Rayakan
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
