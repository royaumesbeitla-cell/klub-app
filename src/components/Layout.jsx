import { Outlet, NavLink } from 'react-router-dom';
import { Home, Ticket, Crown, User } from 'lucide-react';

const Layout = () => {
    return (
        <div className="container">
            <main style={{ minHeight: '100vh', paddingBottom: '90px' }}>
                <Outlet />
            </main>

            <nav className="glass-panel" style={{
                position: 'fixed',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'calc(100% - 32px)',
                maxWidth: '448px',
                height: '70px',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                zIndex: 100,
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
                <NavItem to="/" icon={<Home size={24} />} label="Home" />
                <NavItem to="/offers" icon={<Ticket size={24} />} label="Offers" />
                <NavItem to="/subscription" icon={<Crown size={24} />} label="KLUB+" />
                <NavItem to="/profile" icon={<User size={24} />} label="Profile" />
            </nav>
        </div>
    );
};

const NavItem = ({ to, icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex-center ${isActive ? 'active' : ''}`
        }
        style={{
            flexDirection: 'column',
            gap: '4px',
            color: 'var(--text-secondary)',
            transition: 'var(--transition-fast)',
            width: '60px'
        }}
    >
        {({ isActive }) => (
            <>
                <div style={{
                    color: isActive ? 'var(--color-secondary)' : 'inherit',
                    filter: isActive ? 'drop-shadow(0 0 8px var(--color-secondary))' : 'none'
                }}>
                    {icon}
                </div>
                <span style={{
                    fontSize: '10px',
                    fontWeight: 500,
                    color: isActive ? 'var(--text-primary)' : 'inherit'
                }}>
                    {label}
                </span>
            </>
        )}
    </NavLink>
);

export default Layout;
