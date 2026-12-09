import { Link } from 'react-router-dom';
import img18 from '../assets/images/img18.png';

const ConfirmPage = () => (
    <main className="content-page confirmation-page">
        <section className="confirmation-card surface-card">
            <img src={img18} alt="" className="confirmation-card__image" />
            <span className="eyebrow">Order received</span>
            <h1 className="section-title">Thank you. We’ve got it.</h1>
            <p className="section-copy">Your order has been submitted for review. Please check your profile for updates.</p>
            <Link to="/" className="button-primary">Back to home</Link>
        </section>
    </main>
);

export default ConfirmPage;
