import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CartPage = () => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await fetch('/api/profile', {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                });

                if (!response.ok) {
                    throw new Error('Failed to load cart');
                }

                const data = await response.json();
                const items = data.user.cart || [];
                setCart(items);
                calculateTotal(items);
            } catch (error) {
                console.error('Error fetching cart data:', error);
            }
        };
        fetchCart();
    }, []);

    const calculateTotal = (items) => {
        setTotal(items.reduce((sum, item) => sum + item.productPrice * item.quantity, 0));
    };

    const handleRemove = async (productId) => {
        try {
            const response = await fetch('/api/remove', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId }),
            });
            const data = await response.json();
            if (response.ok) {
                const updatedCart = cart.filter(item => item.productId !== productId);
                setCart(updatedCart);
                calculateTotal(updatedCart);
            } else {
                console.error('Error removing item from cart:', data.error);
            }
        } catch (error) {
            console.error('Error removing item from cart:', error);
        }
    };

    return (
        <>
            <Navbar />
            <main className="content-page">
                <div className="site-container">
                    <header className="content-page__header">
                        <span className="eyebrow">Your selection</span>
                        <h1 className="section-title">Shopping cart</h1>
                        <p className="section-copy">Review your items before continuing.</p>
                    </header>
                    <section className="cart-card surface-card">
                        {cart.length ? (
                            <>
                                <div className="data-table-wrap">
                                    <table className="data-table">
                                        <thead>
                                            <tr><th>Item</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th>Remove</th></tr>
                                        </thead>
                                        <tbody>
                                            {cart.map(item => (
                                                <tr key={item.productId}>
                                                    <td>{item.productName}</td>
                                                    <td>₹ {item.productPrice}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>₹ {item.productPrice * item.quantity}</td>
                                                    <td><button className="cart-remove" onClick={() => handleRemove(item.productId)}>Remove</button></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="cart-summary">
                                    <span>Total</span><strong>₹ {total}</strong>
                                </div>
                                <div className="cart-actions">
                                    <Link to="/products" className="button-secondary">Continue shopping</Link>
                                    <Link to="/checkout" className="button-primary">Continue to checkout <span aria-hidden="true">→</span></Link>
                                </div>
                            </>
                        ) : (
                            <div className="cart-empty">
                                <span aria-hidden="true">✚</span>
                                <h2>Your cart is ready for something good.</h2>
                                <p className="section-copy">Browse our collection and add the essentials you need.</p>
                                <Link to="/products" className="button-primary">Explore products</Link>
                            </div>
                        )}
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default CartPage;
