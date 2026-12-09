import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'react-toastify';

const ProfilePage = () => {
    const [user, setUser] = useState({});
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch('/api/profile', {
                    method: 'GET',
                    credentials: 'include',
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch profile');
                }

                const data = await response.json();
                setUser(data.user);
            } catch (err) {
                console.error('Error fetching profile:', err);
                setError('We could not load your profile. Please sign in again.');
                toast.error('An error occurred while fetching profile data');
            }
        };

        fetchProfile();
    }, []);

    return (
        <>
            <Navbar />
            <main className="content-page">
                <div className="site-container">
                    <header className="content-page__header">
                        <span className="eyebrow">Your account</span>
                        <h1 className="section-title">Hello, {user.username || 'there'}.</h1>
                        <p className="section-copy">A quick overview of your details and recent activity.</p>
                    </header>
                    {error ? (
                        <div className="catalog-state" role="alert">{error}</div>
                    ) : (
                        <div className="profile-grid">
                            <section className="profile-card surface-card">
                                <span className="profile-card__icon" aria-hidden="true">◎</span>
                                <h2>Personal details</h2>
                                <dl>
                                    <div><dt>Name</dt><dd>{user.username || 'N/A'}</dd></div>
                                    <div><dt>Email</dt><dd>{user.email || 'N/A'}</dd></div>
                                </dl>
                            </section>
                            <section className="profile-card surface-card">
                                <span className="profile-card__icon" aria-hidden="true">▤</span>
                                <h2>Order activity</h2>
                                {user.cart && user.cart.length > 0 ? (
                                    <ul className="profile-order-list">
                                        {user.cart.map((item, index) => (
                                            <li key={`${item.productId}-${index}`}>
                                                <span>Product #{item.productId}</span>
                                                <strong>Qty {item.quantity}</strong>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="section-copy">No items in your order activity yet.</p>
                                )}
                            </section>
                        </div>
                    )}
                    <Link to="/products" className="button-primary profile-continue">Continue shopping <span aria-hidden="true">→</span></Link>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default ProfilePage;
