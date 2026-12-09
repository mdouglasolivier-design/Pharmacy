import img13 from '../assets/images/img13.jpg';
import img14 from '../assets/images/img14.jpg';

const AboutPage = () => (
    <main className="content-page">
        <div className="site-container about-grid">
            <section className="about-copy">
                <span className="eyebrow">About Carewell</span>
                <h1 className="section-title">Care that feels a little more human.</h1>
                <p>At Carewell Pharmacy, we believe everyday healthcare should feel clear, convenient and personal. Our goal is to make it easier to find the essentials you need and the support you deserve.</p>
                <p>From browsing our product selection to getting in touch with our team, we aim to make every step feel thoughtful and straightforward. Your wellbeing is at the heart of what we do.</p>
            </section>
            <div className="about-grid__images">
                <img src={img13} alt="A welcoming pharmacy care environment" />
                <img src={img14} alt="Pharmacy products arranged for everyday care" />
            </div>
        </div>
    </main>
);

export default AboutPage;
