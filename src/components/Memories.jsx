import './Memories.css';

function Memories() {
    return (
        <section className="memories section" id="memories">
            <div className="container">
                <div className="memories-banner">
                    <div className="memories-banner-content">
                        <span className="memories-badge">✨ Kenangan Indah</span>
                        <h2 className="memories-title">Mulai Perjalananmu</h2>
                        <p className="memories-description">
                            Pilih dan cari kenangan-kenangan terpilih yang ingin kamu lihat dan rayakan bersama Sarah Amelia
                        </p>
                    </div>
                    <div className="memories-banner-image">
                        <div className="image-placeholder">
                            <span>📸</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Memories;
