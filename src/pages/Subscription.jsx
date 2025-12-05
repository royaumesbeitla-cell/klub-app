import { Check } from 'lucide-react';

const Subscription = () => {
    return (
        <div style={{ padding: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px', marginTop: '24px' }}>
                <h1 className="text-gradient" style={{ fontSize: '32px', marginBottom: '8px' }}>KLUB+</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Elevate your lifestyle</p>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px' }}>Win Big with KLUB</h3>
                <div className="hide-scrollbar" style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
                    <PrizeCard rank="1st" title="5 Annual Passes" color="gold" />
                    <PrizeCard rank="2nd" title="3 Annual Passes" color="silver" />
                    <PrizeCard rank="3rd" title="Team Monthly Pass" color="#cd7f32" />
                </div>
            </div>

            <div className="glass-panel" style={{
                padding: '32px',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-primary)',
                background: 'linear-gradient(180deg, rgba(107, 70, 193, 0.1), rgba(0, 0, 0, 0))',
                marginBottom: '32px'
            }}>
                <div className="flex-center" style={{ flexDirection: 'column', marginBottom: '24px' }}>
                    <span style={{ fontSize: '48px', fontWeight: 700 }}>$9.99</span>
                    <span style={{ color: 'var(--text-secondary)' }}>/ month</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                    {['Unlimited access to all offers', 'Priority booking', 'Exclusive events', 'Partner rewards'].map((item, i) => (
                        <div key={i} className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                            <div className="flex-center" style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: 'var(--color-primary)'
                            }}>
                                <Check size={14} color="white" />
                            </div>
                            <span style={{ fontSize: '14px' }}>{item}</span>
                        </div>
                    ))}
                </div>

                <button style={{
                    width: '100%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '16px',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 700,
                    fontSize: '16px',
                    boxShadow: '0 4px 20px rgba(107, 70, 193, 0.4)'
                }}>
                    Subscribe Now
                </button>
            </div>
        </div>
    );
};

const PrizeCard = ({ rank, title, color }) => (
    <div className="glass-panel" style={{
        minWidth: '140px',
        padding: '16px',
        borderRadius: 'var(--radius-md)',
        borderTop: `4px solid ${color}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
    }}>
        <span style={{ fontWeight: 800, fontSize: '24px', color: color }}>{rank}</span>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Prize</span>
        <span style={{ fontSize: '14px', fontWeight: 600, marginTop: '8px', lineHeight: '1.2' }}>{title}</span>
    </div>
);

export default Subscription;
