import { Link } from 'react-router-dom';
import img1 from '../assets/images/img1.png';

const Home = () => {
    return (
        <main>
            <section className="hero">
                <div className="site-container hero__grid">
                    <div className="hero__content">
                        <span className="eyebrow"><span className="hero__status-dot" /> Care for every day</span>
                        <h1>Better health starts with <span>better care.</span></h1>
                        <p className="hero__copy">
                            Your trusted pharmacy for everyday essentials, thoughtful service and support you can count on.
                        </p>
                        <div className="hero__actions">
                            <Link to="/products" className="button-primary">Explore products <span aria-hidden="true">→</span></Link>
                            <Link to="/about" className="hero__text-link">Get to know us <span aria-hidden="true">↗</span></Link>
                        </div>
                        <div className="hero__assurance">
                            <span className="hero__assurance-icon" aria-hidden="true">✓</span>
                            <p><strong>Here for your wellbeing</strong><br />Support that puts people first.</p>
                        </div>
                    </div>
                    <div className="hero__visual">
                        <div className="hero__visual-orbit" aria-hidden="true" />
                        <img src={img1} alt="A person using a pharmacy app" />
                        <div className="hero__visual-note">
                            <span className="hero__note-icon" aria-hidden="true">✦</span>
                            <span><strong>Care, made simple</strong><small>Support when you need it</small></span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trust-strip" aria-label="Our service commitments">
                <div className="site-container trust-strip__inner">
                    <div><span className="trust-strip__icon">✚</span><span><strong>Everyday essentials</strong><small>Products for your routine</small></span></div>
                    <div><span className="trust-strip__icon">♡</span><span><strong>People-first support</strong><small>Here to help you choose</small></span></div>
                    <div><span className="trust-strip__icon">⌂</span><span><strong>Easy online access</strong><small>Browse from wherever you are</small></span></div>
                </div>
            </section>

            <section className="home-intro site-container">
                <div>
                    <span className="eyebrow">A little more care</span>
                    <h2 className="section-title">Wellness feels better<br />when it feels personal.</h2>
                </div>
                <div className="home-intro__copy">
                    <p className="section-copy">Find the essentials you need, with a friendly team and a simple way to shop. We’re here to make everyday care feel a little easier.</p>
                    <Link to="/products" className="home-intro__link">Browse our collection <span aria-hidden="true">→</span></Link>
                </div>
            </section>
        </main>
    );
}

export default Home;
