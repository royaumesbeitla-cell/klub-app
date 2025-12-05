import { Search, Filter } from 'lucide-react';

const Offers = () => {
    return (
        <div style={{ padding: '24px' }}>
            <h1 style={{ marginBottom: '24px' }}>Offers</h1>

            <div className="flex-center" style={{ gap: '12px', marginBottom: '24px' }}>
                <div className="glass-panel" style={{
                    flex: 1,
                    height: '48px',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 16px',
                    gap: '12px'
                }}>
                    <Search size={20} color="var(--text-secondary)" />
                    <input
                        type="text"
                        placeholder="Search places..."
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            width: '100%',
                            outline: 'none',
                            fontSize: '14px'
                        }}
                    />
                </div>
                <button className="glass-panel flex-center" style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%'
                }}>
                    <Filter size={20} />
                </button>
            </div>

            <div className="grid-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} style={{
                        aspectRatio: '3/4',
                        background: 'var(--bg-surface)',
                        borderRadius: 'var(--radius-md)'
                    }} />
                ))}
            </div>
        </div>
    );
};

export default Offers;
