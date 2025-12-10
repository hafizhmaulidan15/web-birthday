import { useState } from 'react';
import './Wishes.css';

function Wishes() {
    const [formData, setFormData] = useState({
        name: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.message) {
            setSubmitted(true);
            setTimeout(() => {
                setFormData({ name: '', message: '' });
                setSubmitted(false);
            }, 3000);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section className="wishes section" id="wishes">
            <div className="container">
                <div className="wishes-card">
                    <div className="wishes-icon-badge">
                        <span className="logo-icon">🎂</span>
                        <span className="logo-text">Happy <span className="text-gradient">Birthday</span></span>
                    </div>

                    <h2 className="wishes-title">
                        Yah, Lagi <span className="text-gradient">Nunggu</span> Nih!
                    </h2>

                    <p className="wishes-description">
                        Kesempatan untuk mengirim ucapan spesial menuju hari besar 🎉
                        <br />
                        Jadi, jalankan <strong>keyboard</strong>, 💻 Ketik sesuatu yang indah dan jangan lupa
                        <strong> kirim</strong> cintamu.
                    </p>

                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="wishes-form">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Nama kamu..."
                                className="wishes-input"
                                required
                            />
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tulis ucapan terbaikmu..."
                                className="wishes-textarea"
                                rows="3"
                                required
                            ></textarea>
                            <button type="submit" className="btn btn-primary wishes-btn">
                                🎉 Kirim Sekarang
                            </button>
                        </form>
                    ) : (
                        <div className="success-message">
                            <span>✅</span> Terima kasih! Ucapanmu telah terkirim!
                        </div>
                    )}

                    <p className="wishes-footer-text">
                        Punya pertanyaan? <a href="#">Hubungi kami</a>
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Wishes;
