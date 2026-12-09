import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const DashboardStat = ({ icon, label, value, to, tone }) => (
    <Link to={to} className={`dashboard-stat dashboard-stat--${tone}`}>
        <span className="dashboard-stat__icon" aria-hidden="true">{icon}</span>
        <span className="dashboard-stat__label">{label}</span>
        <strong className="dashboard-stat__value">{value}</strong>
        <span className="dashboard-stat__link">View details <span aria-hidden="true">→</span></span>
    </Link>
);

DashboardStat.propTypes = {
    icon: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    to: PropTypes.string.isRequired,
    tone: PropTypes.string.isRequired,
};

const AdminPage = () => {
    const [data, setData] = useState({ products: [], orders: [], messages: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadDashboard = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const endpoints = ['/api/products', '/api/admin/checkouts', '/api/messages'];
            const responses = await Promise.all(endpoints.map((endpoint) => fetch(endpoint, { credentials: 'include' })));
            const failed = responses.find((response) => !response.ok);
            if (failed) throw new Error('Some dashboard information could not be loaded.');
            const [products, orders, messages] = await Promise.all(responses.map((response) => response.json()));
            setData({ products, orders, messages });
        } catch (loadError) {
            setError(loadError.message || 'Dashboard information could not be loaded.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    const pendingOrders = data.orders.filter((order) => !order.status || order.status === 'Pending');
    const lowStock = data.products.filter((product) => Number(product.productQuantity) <= 10);
    const stats = [
        { icon: '✚', label: 'Medicines in catalogue', value: data.products.length, to: '/admin/medications', tone: 'green' },
        { icon: '▤', label: 'Orders awaiting review', value: pendingOrders.length, to: '/admin/prescriptions', tone: 'amber' },
        { icon: '✉', label: 'Customer messages', value: data.messages.length, to: '/admin/messages', tone: 'blue' },
        { icon: '!', label: 'Low-stock medicines', value: lowStock.length, to: '/admin/medications', tone: 'rose' },
    ];

    return (
        <main className="admin-dashboard">
            <header className="dashboard-welcome">
                <div>
                    <span className="eyebrow">Good to see you</span>
                    <h2>Here’s your pharmacy at a glance.</h2>
                    <p>Keep an eye on your catalogue, customer requests and stock.</p>
                </div>
                <Link to="/admin/medications/new" className="button-primary">+ Add a medicine</Link>
            </header>

            {error && (
                <div className="dashboard-error" role="alert">
                    <span>{error}</span>
                    <button className="button-secondary" onClick={loadDashboard}>Try again</button>
                </div>
            )}

            <section className="dashboard-stats" aria-label="Pharmacy overview">
                {stats.map((stat) => (
                    <DashboardStat key={stat.label} {...stat} value={loading || error ? '—' : stat.value} />
                ))}
            </section>

            <div className="dashboard-panels">
                <section className="dashboard-panel">
                    <header className="dashboard-panel__header">
                        <div><span className="eyebrow">Needs attention</span><h2>Orders to review</h2></div>
                        <Link to="/admin/prescriptions">View all <span aria-hidden="true">→</span></Link>
                    </header>
                    {loading ? (
                        <p className="dashboard-panel__empty">Loading recent orders…</p>
                    ) : error ? (
                        <p className="dashboard-panel__empty">Order information is temporarily unavailable.</p>
                    ) : pendingOrders.length ? (
                        <ul className="dashboard-order-list">
                            {pendingOrders.slice(0, 5).map((order) => (
                                <li key={order._id}>
                                    <span className="dashboard-order-list__icon" aria-hidden="true">▤</span>
                                    <span className="dashboard-order-list__details"><strong>{order.name || 'Customer order'}</strong><small>Prescription submitted for review</small></span>
                                    <span className="status-pill status-pill--pending">Pending</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="dashboard-panel__empty">You’re all caught up. No orders need review.</p>
                    )}
                </section>

                <section className="dashboard-panel">
                    <header className="dashboard-panel__header">
                        <div><span className="eyebrow">Stock watch</span><h2>Low-stock medicines</h2></div>
                        <Link to="/admin/medications">Catalogue <span aria-hidden="true">→</span></Link>
                    </header>
                    {loading ? (
                        <p className="dashboard-panel__empty">Loading inventory…</p>
                    ) : error ? (
                        <p className="dashboard-panel__empty">Inventory information is temporarily unavailable.</p>
                    ) : lowStock.length ? (
                        <ul className="dashboard-stock-list">
                            {lowStock.slice(0, 5).map((product) => (
                                <li key={product.productId}>
                                    {product.imageUrl ? <img src={product.imageUrl} alt="" /> : <span className="dashboard-stock-list__icon" aria-hidden="true">✚</span>}
                                    <span><strong>{product.productName}</strong><small>Product #{product.productId}</small></span>
                                    <span className="dashboard-stock-list__quantity">{product.productQuantity} left</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="dashboard-panel__empty">All listed medicines have more than 10 units in stock.</p>
                    )}
                </section>
            </div>

            <section className="dashboard-shortcuts">
                <div><span className="eyebrow">Quick access</span><h2>Manage your store</h2></div>
                <Link to="/admin/medications" className="dashboard-shortcut"><span aria-hidden="true">✚</span> Browse medicines <b>→</b></Link>
                <Link to="/admin/messages" className="dashboard-shortcut"><span aria-hidden="true">✉</span> Customer messages <b>→</b></Link>
                <Link to="/admin/prescriptions" className="dashboard-shortcut"><span aria-hidden="true">▤</span> Review prescriptions <b>→</b></Link>
            </section>
        </main>
    );
};

export default AdminPage;
