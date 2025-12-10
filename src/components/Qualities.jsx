import './Qualities.css';

function Qualities() {
    const items = [
        {
            icon: '🎓',
            title: 'Perjalanan Pendidikan',
            description: 'Dari TK hingga sarjana, menorehkan prestasi gemilang',
            tag: 'Pendidikan',
            color: 'blue'
        },
        {
            icon: '💼',
            title: 'Pencapaian Karir',
            description: 'Sukses meniti karir dengan dedikasi tinggi',
            tag: 'Profesi',
            tagColor: 'active',
            color: 'purple'
        },
        {
            icon: '✈️',
            title: 'Petualangan Seru',
            description: 'Menjelajahi berbagai tempat indah di dunia',
            tag: 'Traveling',
            color: 'orange'
        },
        {
            icon: '🏆',
            title: 'Prestasi Luar Biasa',
            description: 'Mengumpulkan berbagai penghargaan membanggakan',
            tag: 'Achievement',
            color: 'green'
        },
        {
            icon: '❤️',
            title: 'Hubungan & Sahabat',
            description: 'Membangun koneksi bermakna dengan orang terkasih',
            tag: 'Relationship',
            color: 'pink'
        },
        {
            icon: '🌟',
            title: 'Hobi & Passion',
            description: 'Menekuni berbagai kegiatan yang dicintai',
            tag: 'Lifestyle',
            color: 'blue'
        }
    ];

    return (
        <section className="qualities section" id="qualities">
            <div className="container">
                <div className="qualities-header">
                    <div className="qualities-header-left">
                        <h2 className="qualities-title">Jadwal Program</h2>
                        <p className="qualities-subtitle">
                            Berbagai milestone dan momen penting dalam perjalanan hidup
                        </p>
                    </div>
                    <div className="qualities-header-right">
                        <div className="status-dots">
                            <span className="status-dot green"></span>
                            <span className="status-dot yellow"></span>
                            <span className="status-dot red"></span>
                        </div>
                        <a href="#" className="see-all-link">Lihat Semua →</a>
                    </div>
                </div>

                <div className="qualities-grid">
                    {items.map((item, index) => (
                        <div key={index} className="quality-card">
                            <div className={`quality-icon ${item.color}`}>
                                {item.icon}
                            </div>
                            <h3 className="quality-title">{item.title}</h3>
                            <p className="quality-description">{item.description}</p>
                            <span className={`quality-tag ${item.tagColor || ''}`}>{item.tag}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Qualities;
