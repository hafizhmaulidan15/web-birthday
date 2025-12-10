import './Stats.css';

function Stats() {
    const stats = [
        {
            icon: '🎂',
            value: '25',
            label: 'Tahun Bahagia',
            color: 'blue'
        },
        {
            icon: '🌟',
            value: '9,125',
            label: 'Hari Menginspirasi',
            color: 'purple'
        },
        {
            icon: '💝',
            value: '212,533',
            label: 'Momen Berharga',
            color: 'orange'
        },
        {
            icon: '🎊',
            value: '365,756',
            label: 'Senyuman Indah',
            color: 'green'
        }
    ];

    return (
        <section className="stats section" id="stats">
            <div className="container">
                <div className="stats-card">
                    <div className="stats-card-header">
                        <span className="stats-badge">📊 Fun Facts</span>
                        <h2 className="stats-title">
                            Statistik <span className="text-gradient">Hafizh Maulidan</span>
                        </h2>
                        <p className="stats-subtitle">
                            Data luar biasa dari perjalanan hidup yang menakjubkan. Kami
                            menyajikan fakta-fakta seru untuk masa depanmu.
                        </p>
                    </div>

                    <div className="stats-row">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item">
                                <div className={`stat-icon ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <div className="stat-info">
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Stats;
