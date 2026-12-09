import { Link, useLoaderData, useLocation, useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { toast } from 'react-toastify';

const ProductPage = () => {
    const { id } = useParams();
    const product = useLoaderData();
    const navigate = useNavigate();
    const location = useLocation();
    const [userType, setUserType] = useState(null);
    const [quantity, setQuantity] = useState('');

    useEffect(() => {
        const getUserType = () => {
            const authToken = document.cookie
                .split('; ')
                .find(row => row.startsWith('Authtoken'))
                ?.split('=')[1];
            if (authToken) {
                const decoded = jwtDecode(authToken);
                return decoded.userType;
            }
            return null;
        };

        setUserType(getUserType());
    }, []);

    const cartAdding = async () => {
        if (Number(quantity) > product.productQuantity) {
            toast.error('Quantity exceeds available stock!');
            return;
        }

        try {
            const res = await fetch(`/api/add/${id}/${quantity}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include', 
                body: JSON.stringify({ id, quantity, productName: product.productName, productPrice: product.productPrice })
            });

            if (res.ok) {
                navigate('/cart-page');
            } else {
                console.error('Failed to add product to cart:', await res.json());
            }
        } catch (error) {
            console.error('Error adding product to cart:', error);
        }
    };

    const deleteProduct = async () => {
        const confirm = window.confirm("Sure want to delete?!");
        if (!confirm) return;

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                navigate(location.pathname.startsWith('/admin/') ? '/admin/medications' : '/products');
            } else {
                console.error('Failed to delete product:', await res.json());
            }
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    return (
        <main className="content-page">
            <div className="site-container">
                <Link className="product-detail__back" to={location.pathname.startsWith('/admin/') ? '/admin/medications' : '/products'}>← Back to products</Link>
                <section className="product-detail surface-card">
                    <div className="product-detail__image">
                        {product.imageUrl ? (
                            <img src={product.imageUrl} alt={product.productName} />
                        ) : (
                            <><span aria-hidden="true">✚</span><small aria-hidden="true">CAREWELL</small></>
                        )}
                    </div>
                    <div className="product-detail__content">
                        <span className="eyebrow">Wellness essential</span>
                        <h1 className="section-title">{product.productName}</h1>
                        <p className="section-copy">{product.productDescription}</p>
                        <div className="product-detail__price">₹{product.productPrice}</div>
                        {userType === 'admin' && (
                            <p className="product-detail__stock">Available stock: <strong>{product.productQuantity}</strong></p>
                        )}
                        {userType === 'user' && (
                            <div className="product-detail__purchase">
                                <label className="field-label" htmlFor="quantity">Quantity</label>
                                <input
                                    type="number"
                                    id="quantity"
                                    name="quantity"
                                    min="1"
                                    max={product.productQuantity}
                                    className="field-control"
                                    required
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                />
                                <button onClick={cartAdding} className="button-primary">Add to cart <span aria-hidden="true">→</span></button>
                            </div>
                        )}
                        {userType === "admin" && (
                            <div className="product-detail__admin-actions">
                                <Link to={location.pathname.startsWith('/admin/') ? `/admin/medications/${id}/edit` : `/edit-product/${id}`} className="button-primary">Edit product</Link>
                                <button onClick={deleteProduct} className="button-secondary product-detail__delete">Remove product</button>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default ProductPage;
