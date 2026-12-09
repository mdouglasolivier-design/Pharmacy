import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "./ProductCard";

const ProductCards = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const isAdminCatalog = location.pathname.startsWith('/admin/');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/products");
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <main className="catalog-page">
            <div className="site-container">
                <header className="catalog-header">
                    <div>
                        <span className="eyebrow">Carewell collection</span>
                        <h1 className="section-title">Everyday essentials,<br />all in one place.</h1>
                    </div>
                    <p className="section-copy">Browse our selection of health and wellness products, chosen to support the routines that help you feel your best.</p>
                </header>
                {loading ? (
                    <div className="catalog-state" role="status">Loading products…</div>
                ) : products.length ? (
                    <div className="product-grid">
                        {products.map((product) => (
                            <ProductCard key={product.productId} product={product} isAdminCatalog={isAdminCatalog} />
                        ))}
                    </div>
                ) : (
                    <div className="catalog-state">No products are available right now. Please check back soon.</div>
                )}
            </div>
        </main>
    );
};

export default ProductCards;
