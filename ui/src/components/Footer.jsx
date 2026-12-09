import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="site-container site-footer__top">
                <Link to="/" className="brand brand--footer" aria-label="Carewell Pharmacy home">
                    <span className="brand__mark" aria-hidden="true">✚</span>
                    <span className="brand__name">carewell<span>pharmacy</span></span>
                </Link>
                <p>Everyday care, with a little more heart.</p>
                <div className="site-footer__links">
                    <Link to="/products">Shop</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
            <div className="site-container site-footer__bottom">
                <span>© {new Date().getFullYear()} Carewell Pharmacy. All rights reserved.</span>
                <span>Thoughtful care for everyday wellbeing.</span>
            </div>
        </footer>
    )
}

export default Footer