import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const ProductCard = ({ product, isAdminCatalog = false }) => {
    const productPath = isAdminCatalog
        ? `/admin/medications/${product.productId}`
        : `/products/${product.productId}`;

    return (
        <article className="product-card">
            <div className="product-card__art">
                {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.productName} loading="lazy" />
                ) : (
                    <>
                        <span aria-hidden="true">✚</span>
                        <small aria-hidden="true">CAREWELL</small>
                    </>
                )}
            </div>
            <div className="product-card__body">
                <span className="product-card__tag">Wellness essential</span>
                <h2>{product.productName}</h2>
                <p>{product.productDescription}</p>
                <div className="product-card__footer">
                    <Link to={productPath} className="product-card__link">
                        View details <span aria-hidden="true">→</span>
                    </Link>
                    {product.productPrice != null && <span className="product-card__price">₹{product.productPrice}</span>}
                </div>
            </div>
        </article>
    );
};

ProductCard.propTypes = {
    product: PropTypes.shape({
        productId: PropTypes.number.isRequired,
        productName: PropTypes.string.isRequired,
        productDescription: PropTypes.string.isRequired,
        productPrice: PropTypes.number.isRequired,
        imageUrl: PropTypes.string,
    }).isRequired,
    isAdminCatalog: PropTypes.bool,
};

export default ProductCard;

