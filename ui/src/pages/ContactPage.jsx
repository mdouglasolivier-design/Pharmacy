import { useState } from 'react';

const ContactPage = () => {
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [message, setMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const contactData = {
            email,
            mobileNumber: phoneNumber,
            message,
        };

        try {
            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData),
            });

            if (!response.ok) {
                throw new Error('Failed to send message');
            }

            setSuccessMessage('Thank you. Your message has been sent.');
            setIsError(false);
            setEmail('');
            setPhoneNumber('');
            setMessage('');
        } catch (error) {
            console.error('Error submitting the form:', error);
            setSuccessMessage('We could not send your message. Please try again.');
            setIsError(true);
        }
    };

    return (
        <main className="content-page">
            <div className="site-container">
                <header className="content-page__header">
                    <span className="eyebrow">We’re here to help</span>
                    <h1 className="section-title">Let’s talk about your care.</h1>
                    <p className="section-copy">Send our team a message and we’ll be glad to help with your general questions.</p>
                </header>
                <section className="form-card">
                    {successMessage && (
                        <p className={`form-message${isError ? ' form-message--error' : ''}`} role="status">
                            {successMessage}
                        </p>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div className="form-card__grid">
                            <div className="form-card__field">
                                <label className="field-label" htmlFor="contact-email">Email address</label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="field-control"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div className="form-card__field">
                                <label className="field-label" htmlFor="phoneNumber">Phone number</label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    required
                                    className="field-control"
                                    placeholder="Your contact number"
                                />
                            </div>
                            <div className="form-card__field form-card__field--full">
                                <label className="field-label" htmlFor="message">How can we help?</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    className="field-control"
                                    rows="5"
                                    placeholder="Write your message here"
                                />
                            </div>
                        </div>
                        <button type="submit" className="button-primary">Send message <span aria-hidden="true">→</span></button>
                    </form>
                </section>
            </div>
        </main>
    );
};

export default ContactPage;
