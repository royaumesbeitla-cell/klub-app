import { Settings, LogOut } from 'lucide-react';

const Profile = () => {
    return (
        <div style={{ padding: '24px' }}>
            <header className="flex-between" style={{ marginBottom: '48px' }}>
                <h1>Profile</h1>
                <Settings size={24} />
            </header>

            <div className="flex-center" style={{ flexDirection: 'column', marginBottom: '48px' }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'var(--bg-surface)',
                    marginBottom: '16px',
                    border: '2px solid var(--color-primary)'
                }} />
                <h2>Alex Doe</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Member since 2024</p>
            </div>

            <div className="glass-panel" style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                {['Account Settings', 'Notifications', 'Privacy', 'Help & Support'].map((item, i) => (
                    <div key={i} style={{
                        padding: '16px 24px',
                        borderBottom: i !== 3 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span>{item}</span>
                    </div>
                ))}
            </div>

            <button className="flex-center" style={{
                width: '100%',
                marginTop: '32px',
                color: 'var(--color-accent-pink)',
                gap: '8px'
            }}>
                <LogOut size={20} />
                <span>Sign Out</span>
            </button>
        </div>
    );
};

export default Profile;
