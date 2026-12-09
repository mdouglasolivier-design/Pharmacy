import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AdminPresPage = () => {
    const [checkouts, setCheckouts] = useState([]);

    useEffect(() => {
        const fetchCheckouts = async () => {
            try {
                const response = await fetch('/api/admin/checkouts');
                const data = await response.json();
                setCheckouts(data);
            } catch (error) {
                console.error('Error fetching checkouts:', error);
            }
        };

        fetchCheckouts();
    }, []);

    const handleConfirmOrder = async (id) => {
        try {
            const response = await fetch(`/api/admin/checkouts/${id}/confirm`, {
                method: 'PUT',
            });

            if (response.ok) {
                setCheckouts(checkouts.map((checkout) =>
                    checkout._id === id ? { ...checkout, confirmedByAdmin: true, status: 'Confirmed' } : checkout
                ));
            } else {
                console.error('Error confirming order');
            }
        } catch (error) {
            console.error('Error confirming order:', error);
        }
    };

    const handleRejectOrder = async (id) => {
        try {
            const response = await fetch(`/api/admin/checkouts/${id}/reject`, {
                method: 'PUT',
            });

            if (response.ok) {
                setCheckouts(checkouts.map((checkout) =>
                    checkout._id === id ? { ...checkout, confirmedByAdmin: false, status: 'Cancelled' } : checkout
                ));
            } else {
                console.error('Error rejecting order');
            }
        } catch (error) {
            console.error('Error rejecting order:', error);
        }
    };

    return (
        <main className="content-page">
            <div className="site-container">
                <header className="content-page__header">
                    <span className="eyebrow">Carewell workspace</span>
                    <h1 className="section-title">Order review</h1>
                    <p className="section-copy">Review submitted customer details and prescription files.</p>
                </header>
                {checkouts.length ? (
                    <ul className="order-review-list">
                        {checkouts.map((checkout) => (
                            <li key={checkout._id} className="order-review-card surface-card">
                                <div className="order-review-card__file">
                                    <img src={checkout.imageUrl} alt={checkout.prescription.originalname} />
                                </div>
                                <div className="order-review-card__details">
                                    <span className="eyebrow">Order details</span>
                                    <h2>{checkout.name}</h2>
                                    <p><strong>Delivery address</strong>{checkout.address}</p>
                                    <p><strong>Contact number</strong>{checkout.contactNumber}</p>
                                    <p><strong>Prescription</strong>{checkout.prescription.originalname}</p>
                                    {checkout.status === 'Confirmed' ? (
                                        <span className="order-status order-status--confirmed">Confirmed</span>
                                    ) : checkout.status === 'Cancelled' ? (
                                        <span className="order-status order-status--cancelled">Cancelled</span>
                                    ) : (
                                        <div className="order-review-card__actions">
                                            <button onClick={() => handleConfirmOrder(checkout._id)} className="button-primary">Confirm order</button>
                                            <button onClick={() => handleRejectOrder(checkout._id)} className="button-secondary order-review-card__reject">Reject</button>
                                        </div>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="catalog-state">There are no orders to review.</div>
                )}
                <Link to="/admin" className="admin-back-link">← Back to dashboard</Link>
            </div>
        </main>
    );
};

export default AdminPresPage;
