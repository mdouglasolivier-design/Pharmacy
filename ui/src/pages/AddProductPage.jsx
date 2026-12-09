import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddProductPage = () => {
  const [productName, setProductName] = useState('');
  const [productId, setProductId] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productQuantity, setProductQuantity] = useState('');
  const [productImage, setProductImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!productImage) {
      setImagePreview('');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(productImage);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [productImage]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    setImageError('');
    if (!file) {
      setProductImage(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProductImage(null);
      setImageError('Image size must be 5 MB or less.');
      event.target.value = '';
      return;
    }
    setProductImage(file);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('productName', productName);
    formData.append('productId', productId);
    formData.append('productDescription', productDescription);
    formData.append('productPrice', productPrice);
    formData.append('productQuantity', productQuantity);
    formData.append('productImage', productImage);

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Product could not be added');
      }

      toast.success('Medicine added to the catalogue');
      navigate(location.pathname.startsWith('/admin') ? '/admin/medications' : '/products');
    } catch (error) {
      toast.error(error.message || 'Product could not be added. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="content-page">
      <div className="site-container">
        <header className="content-page__header">
          <span className="eyebrow">Carewell workspace</span>
          <h1 className="section-title">Add a medicine</h1>
          <p className="section-copy">Add the medicine details and a clear product image to your catalogue.</p>
        </header>
        <div className="form-card">
          <form onSubmit={submitForm}>
            <div className="form-card__field">
              <label className="field-label" htmlFor="productId">Product ID</label>
              <input type="number" id="productId" name="productId" className="field-control" required value={productId} onChange={(event) => setProductId(event.target.value)} />
            </div>
            <div className="form-card__field">
              <label className="field-label" htmlFor="productName">Medicine name</label>
              <input type="text" id="productName" name="productName" className="field-control" required value={productName} onChange={(event) => setProductName(event.target.value)} />
            </div>
            <div className="form-card__grid">
              <div className="form-card__field">
                <label className="field-label" htmlFor="productQuantity">Quantity in stock</label>
                <input type="number" id="productQuantity" name="productQuantity" className="field-control" min="0" required value={productQuantity} onChange={(event) => setProductQuantity(event.target.value)} />
              </div>
              <div className="form-card__field">
                <label className="field-label" htmlFor="productPrice">Price</label>
                <input type="number" id="productPrice" name="productPrice" className="field-control" min="0" step="0.01" required value={productPrice} onChange={(event) => setProductPrice(event.target.value)} />
              </div>
            </div>
            <div className="form-card__field">
              <label className="field-label" htmlFor="productDescription">Description</label>
              <textarea id="productDescription" name="productDescription" className="field-control" rows="4" placeholder="Add a short, clear product description" value={productDescription} onChange={(event) => setProductDescription(event.target.value)} required />
            </div>
            <div className="form-card__field">
              <label className="field-label" htmlFor="productImage">Medicine image</label>
              <input className="image-upload__input" type="file" id="productImage" name="productImage" accept="image/*" onChange={handleImageChange} required />
              <label className={`image-upload${imagePreview ? ' has-image' : ''}`} htmlFor="productImage">
                {imagePreview ? (
                  <img src={imagePreview} alt="Selected medicine" />
                ) : (
                  <span className="image-upload__prompt"><strong>Choose a product image</strong><small>Any image format · up to 5 MB</small></span>
                )}
                <span className="image-upload__button">{productImage ? 'Change image' : 'Browse files'}</span>
              </label>
              {imageError && <p className="form-message form-message--error" role="alert">{imageError}</p>}
            </div>
            <button className="button-primary" type="submit" disabled={isSubmitting || !productImage}>
              {isSubmitting ? 'Adding medicine…' : 'Add medicine'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default AddProductPage;
