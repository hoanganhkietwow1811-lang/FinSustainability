import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Activity, Leaf } from 'lucide-react';
import useStore from '../store/useStore';

const NavItem = ({ to, icon: Icon, label, active }) => {
    return (
        <Link
            to={to}
            className="nav-item"
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: active ? 'var(--color-primary-pale)' : 'transparent',
                color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
                fontWeight: active ? '600' : '400',
                transition: 'all 0.2s ease'
            }}
        >
            <Icon size={20} />
            <span>{label}</span>
        </Link>
    );
};

const Layout = ({ children }) => {
    const { ecopoints, balance } = useStore();
    const location = useLocation();

    const headerStyle = {
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--color-border)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--shadow-sm)'
    };

    const badgeStyle = (bgColor, textColor, borderColor) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.25rem 0.75rem',
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 'var(--radius-full)',
        fontSize: '0.9rem',
        fontWeight: '600'
    });

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <header style={headerStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '32px', height: '32px',
                        backgroundColor: 'var(--color-primary)',
                        borderRadius: '8px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 'bold'
                    }}>FE</div>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-text-main)' }}>FinEdu</span>
                </div>

                <nav className="desktop-nav" style={{ display: 'flex', gap: '0.5rem' }}>
                    <NavItem to="/" icon={Home} label="Dashboard" active={location.pathname === '/'} />
                    <NavItem to="/learn" icon={BookOpen} label="Learn" active={location.pathname === '/learn'} />
                    <NavItem to="/simulate" icon={Activity} label="Simulate" active={location.pathname === '/simulate'} />
                    <NavItem to="/projects" icon={Leaf} label="Projects" active={location.pathname === '/projects'} />
                </nav>

                {/* Info Badges */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={badgeStyle('#FFF3CD', '#856404', '#FFEEBA')}>
                        <span>Capital</span>
                        <span>${balance}</span>
                    </div>
                    <div style={badgeStyle('#D1E7DD', '#0F5132', '#BADBCC')}>
                        <Leaf size={16} fill="currentColor" />
                        <span>{ecopoints} pts</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container animate-in" style={{ flex: 1, padding: '2rem 1rem' }}>
                {children}
            </main>

            {/* Mobile Nav Placeholder (Hidden by default in desktop view, shown via media queries if I added them, but keeping simple) */}
        </div>
    );
};

export default Layout;
