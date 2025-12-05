import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div style={{ padding: '24px' }}>
            <header className="flex-between" style={{ marginBottom: '32px' }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Welcome back,</p>
                    <h2 style={{ fontSize: '24px' }}>Alex</h2>
                </div>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'var(--bg-surface)',
                    border: '1px solid rgba(255,255,255,0.1)'
                }} />
            </header>

            <section style={{ marginBottom: '32px' }}>
                <motion.div
                    className="glass-panel"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        padding: '24px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, rgba(107, 70, 193, 0.2), rgba(0, 240, 255, 0.1))',
                        border: '1px solid rgba(107, 70, 193, 0.3)'
                    }}
                >
                    <h3 style={{ marginBottom: '8px' }}>Premium Access</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
                        Unlock exclusive discounts at top venues.
                    </p>
                    <button style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: 600,
                        fontSize: '14px'
                    }}>
                        Upgrade to KLUB+
                    </button>
                </motion.div>
            </section>

            <section>
                <div className="flex-between" style={{ marginBottom: '16px' }}>
                    <h3>Trending Now</h3>
                    <span style={{ color: 'var(--color-secondary)', fontSize: '14px' }}>See All</span>
                </div>
                <div className="hide-scrollbar" style={{
                    display: 'flex',
                    gap: '16px',
                    overflowX: 'auto',
                    paddingBottom: '4px'
                }}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} style={{
                            minWidth: '200px',
                            height: '140px',
                            background: 'var(--bg-surface)',
                            borderRadius: 'var(--radius-md)'
                        }} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
