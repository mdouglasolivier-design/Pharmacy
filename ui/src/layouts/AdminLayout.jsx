import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

const navigation = [
    { to: '/admin', end: true, icon: '⌂', label: 'Overview' },
    { to: '/admin/medications', end: true, icon: '✚', label: 'Medications' },
    { to: '/admin/medications/new', icon: '+', label: 'Add medicine' },
    { to: '/admin/prescriptions', icon: '▤', label: 'Prescription review' },
    { to: '/admin/messages', icon: '✉', label: 'Customer messages' },
];

const AdminLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const activeLabel = [...navigation]
        .sort((a, b) => b.to.length - a.to.length)
        .find((item) => location.pathname === item.to || (!item.end && location.pathname.startsWith(`${item.to}/`)))
        ?.label || 'Overview';

    const linkClass = ({ isActive }) => `admin-nav__link${isActive ? ' is-active' : ''}`;

    const handleLogout = async () => {
        await fetch('/api/logout', { credentials: 'include' });
        localStorage.removeItem('userType');
        navigate('/login');
    };

    return (
        <div className={`admin-shell${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`}>
            {mobileOpen && <button className="admin-scrim" aria-label="Close admin menu" onClick={() => setMobileOpen(false)} />}
            <aside className="admin-sidebar" aria-label="Administration navigation">
                <Link to="/admin" className="admin-brand" aria-label="Carewell admin home">
                    <span className="admin-brand__mark">✚</span>
                    <span className="admin-brand__text">Carewell<small>ADMINISTRATION</small></span>
                </Link>
                <div className="admin-sidebar__label">WORKSPACE</div>
                <nav className="admin-nav">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={linkClass}
                            onClick={() => setMobileOpen(false)}
                            title={collapsed ? item.label : undefined}
                        >
                            <span className="admin-nav__icon" aria-hidden="true">{item.icon}</span>
                            <span className="admin-nav__label">{item.label}</span>
                            {item.to === '/admin/prescriptions' && <span className="admin-nav__indicator" aria-hidden="true" />}
                        </NavLink>
                    ))}
                </nav>
                <div className="admin-sidebar__bottom">
                    <Link to="/" className="admin-nav__link" onClick={() => setMobileOpen(false)} title={collapsed ? 'Open storefront' : undefined}>
                        <span className="admin-nav__icon" aria-hidden="true">↗</span>
                        <span className="admin-nav__label">Open storefront</span>
                    </Link>
                    <div className="admin-user">
                        <span className="admin-user__avatar">A</span>
                        <span className="admin-user__details">Administrator<small>Carewell Pharmacy</small></span>
                    </div>
                </div>
            </aside>

            <div className="admin-main">
                <header className="admin-topbar">
                    <div className="admin-topbar__heading">
                        <button className="admin-topbar__menu" onClick={() => setMobileOpen(true)} aria-label="Open admin menu">☰</button>
                        <button className="admin-topbar__collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? '»' : '«'}</button>
                        <div>
                            <span className="admin-topbar__eyebrow">Carewell workspace</span>
                            <h1>{activeLabel}</h1>
                        </div>
                    </div>
                    <div className="admin-topbar__right">
                        <span className="admin-live"><i /> Staff workspace</span>
                        <button className="admin-topbar__logout" onClick={handleLogout}>Sign out</button>
                        <span className="admin-topbar__avatar" aria-label="Administrator">A</span>
                    </div>
                </header>
                <div className="admin-content"><Outlet /></div>
            </div>
            <ToastContainer position="top-right" />
        </div>
    );
};

export default AdminLayout;
