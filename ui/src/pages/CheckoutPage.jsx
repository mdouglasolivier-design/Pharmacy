import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [prescription, setPrescription] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setPrescription(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('address', address);
        formData.append('contactNumber', contactNumber);
        formData.append('prescription', prescription);

        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                navigate('/order');
            } else {
                const data = await response.json();
                setErrorMessage(data.message || 'We could not submit your order. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting checkout:', error);
            setErrorMessage('We could not submit your order. Please try again.');
        }
    };

    return (
        <main className="content-page">
            <div className="site-container checkout-layout">
                <header className="content-page__header">
                    <span className="eyebrow">One last step</span>
                    <h1 className="section-title">Checkout details</h1>
                    <p className="section-copy">Share your delivery details and upload the prescription required for your order.</p>
                </header>
                <section className="form-card">
                    {errorMessage && <p className="form-message form-message--error" role="alert">{errorMessage}</p>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-card__field">
                            <label htmlFor="name" className="field-label">Full name</label>
                            <input id="name" name="name" type="text" className="field-control" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="form-card__field">
                            <label htmlFor="number" className="field-label">Contact number</label>
                            <input id="number" name="contactNumber" type="tel" className="field-control" autoComplete="tel" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} required />
                        </div>
                        <div className="form-card__field">
                            <label htmlFor="address" className="field-label">Delivery address</label>
                            <textarea id="address" name="address" className="field-control" autoComplete="street-address" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} required />
                        </div>
                        <div className="form-card__field">
                            <label htmlFor="prescription" className="field-label">Prescription file</label>
                            <input id="prescription" name="prescription" type="file" accept="image/*,.pdf" className="field-control" onChange={handleFileChange} required />
                            <small className="field-help">Upload a clear image or PDF of your prescription.</small>
                        </div>
                        <button type="submit" className="button-primary">Submit order for review <span aria-hidden="true">→</span></button>
                    </form>
                </section>
            </div>
        </main>
    );
};

export default CheckoutPage;
