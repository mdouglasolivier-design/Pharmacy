import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
    const [userType, setUserType] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const getUserType = () => {
            const authToken = document.cookie
                .split('; ')
                .find(row => row.startsWith('Authtoken'))
                ?.split('=')[1];
            if (authToken) {
                try {
                    return jwtDecode(authToken).userType;
                } catch {
                    return null;
                }
            }
            return null;
        };

        setUserType(getUserType());
    }, []);

    const handleLogout = async () => {
        await fetch('/api/logout', {
            method: 'GET',
            credentials: 'include',
        });
        setUserType(null);
        setMenuOpen(false);
        navigate('/');
    };

    const linkClass = ({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`;

    return (
        <header className="site-header">
            <div className="site-container site-header__inner">
                <Link to="/" className="brand" aria-label="Carewell Pharmacy home">
                    <span className="brand__mark" aria-hidden="true">
                        <svg viewBox="0 0 32 32" fill="none">
                            <path d="M13 5h6v8h8v6h-8v8h-6v-8H5v-6h8V5Z" fill="currentColor" />
                        </svg>
                    </span>
                    <span className="brand__name">carewell<span>pharmacy</span></span>
                </Link>

                <button
                    className="site-header__menu-button"
                    type="button"
                    aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span />
                    <span />
                </button>

                <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
                    <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/products" className={linkClass} onClick={() => setMenuOpen(false)}>Shop</NavLink>
                    <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>About</NavLink>
                    {userType === 'admin' && (
                        <NavLink to="/admin" className={linkClass} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
                    )}
                    {userType === 'user' && (
                        <NavLink to="/contact" className={linkClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>
                    )}
                </nav>

                <div className="site-header__actions">
                    {userType === 'user' && (
                        <Link to="/cart-page" className="site-header__cart" aria-label="Shopping cart">
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="10" cy="20" r="1" fill="currentColor" />
                                <circle cx="18" cy="20" r="1" fill="currentColor" />
                            </svg>
                            <span>Cart</span>
                        </Link>
                    )}
                    {userType ? (
                        <button onClick={handleLogout} className="button-secondary site-header__account">Sign out</button>
                    ) : (
                        <>
                            <Link to="/login" className="site-header__login">Sign in</Link>
                            <Link to="/sign-up" className="button-primary site-header__account">Create account</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;