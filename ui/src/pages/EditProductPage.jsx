import { useEffect, useState } from "react";
import { useLoaderData, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const EditProductPage = () => {
  const product = useLoaderData();
  const [productName, setProductName] = useState(product.productName);
  const [productDescription, setProductDescription] = useState(product.productDescription);
  const [productPrice, setProductPrice] = useState(product.productPrice);
  const [productQuantity, setProductQuantity] = useState(product.productQuantity);
  const [productImage, setProductImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(product.imageUrl || '');
  const [imageError, setImageError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!productImage) {
      setImagePreview(product.imageUrl || '');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(productImage);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [productImage, product.imageUrl]);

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
    formData.append('productDescription', productDescription);
    formData.append('productPrice', productPrice);
    formData.append('productQuantity', productQuantity);
    if (productImage) formData.append('productImage', productImage);

    try {
      const response = await fetch(`/api/products/${product.productId}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData,
      });
      if (!response.ok) {
        const result = await response.json();
        if (response.status === 401) {
          localStorage.removeItem('userType');
          toast.error(result.error);
          navigate('/login', { replace: true, state: { from: location.pathname } });
          return;
        }
        throw new Error(result.error || 'Product could not be updated');
      }

      toast.success('Medicine details updated');
      navigate(location.pathname.startsWith('/admin') ? '/admin/medications' : '/products');
    } catch (error) {
      toast.error(error.message || 'Product could not be updated. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="content-page">
      <div className="site-container">
        <header className="content-page__header">
          <span className="eyebrow">Carewell workspace</span>
          <h1 className="section-title">Edit medicine</h1>
          <p className="section-copy">Update the medicine details or replace its catalogue image.</p>
        </header>
        <div className="form-card">
          <form onSubmit={submitForm}>
            <div className="form-card__field">
              <label className="field-label" htmlFor="productId">System-assigned product ID</label>
              <input type="number" id="productId" className="field-control" readOnly value={product.productId} />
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
              <textarea id="productDescription" name="productDescription" className="field-control" rows="4" value={productDescription} onChange={(event) => setProductDescription(event.target.value)} required />
            </div>
            <div className="form-card__field">
              <span className="field-label">Medicine image</span>
              <input className="image-upload__input" type="file" id="productImage" name="productImage" accept="image/*" onChange={handleImageChange} required={!product.imageUrl} />
              <label className={`image-upload${imagePreview ? ' has-image' : ''}`} htmlFor="productImage">
                {imagePreview ? (
                  <img src={imagePreview} alt={`${productName} medicine`} />
                ) : (
                  <span className="image-upload__prompt"><strong>Choose a product image</strong><small>Any image format · up to 5 MB</small></span>
                )}
                <span className="image-upload__button">{imagePreview ? 'Change image' : 'Browse files'}</span>
              </label>
              {imageError && <p className="form-message form-message--error" role="alert">{imageError}</p>}
            </div>
            <button className="button-primary" type="submit" disabled={isSubmitting || (!product.imageUrl && !productImage)}>
              {isSubmitting ? 'Saving changes…' : 'Save changes'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default EditProductPage;
