import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../data/sampleItems';
import { saveItem } from '../services/storage';
import { validateItemForm } from '../utils/validation';

const INITIAL_FORM = {
  name: '',
  category: '',
  description: '',
  location: '',
  date: new Date().toISOString().split('T')[0],
  contact: '',
};

export default function ReportLost() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [createdItem, setCreatedItem] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };
  const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith('image/')) {
    setSubmitError('Please select a valid image.');
    e.target.value = '';
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    setSubmitError('Image size must be less than 5 MB.');
    e.target.value = '';
    return;
  }

  setSubmitError('');

const reader = new FileReader();

reader.onloadend = () => {
  setImagePreview(reader.result);
};

reader.readAsDataURL(file);
};

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateItemForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const saved = saveItem({ ...formData, status: 'lost' });
      setCreatedItem(saved);
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong while saving your report.');
    }
  };

  return (
    <section className="page-container form-page">
      <div className="page-header">
        <h1>Report a Lost Item</h1>
        <p>Share details about your missing item so other students or campus staff can help return it.</p>
      </div>

      {createdItem && (
        <div className="alert alert-success" role="status">
          <CheckCircle size={20} />
          <div>
            <strong>Lost item reported!</strong> "{createdItem.name}" has been added to the board.
            <div className="alert-actions">
              <Link to={`/items/${createdItem.id}`} className="btn btn-sm btn-primary">
                View Item Details
              </Link>
              <Link to="/browse" className="btn btn-sm btn-secondary">
                Browse All Items
              </Link>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={20} />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="report-form" noValidate>
        <div className="form-group">
          <label htmlFor="name">Item Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder='e.g., Silver MacBook Air Charger (67W)'
            className={errors.name ? 'input-error' : ''}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? 'input-error' : ''}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="error-text">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="date">Date Lost *</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">Last Seen Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Main Library - 2nd Floor Study Tables"
            className={errors.location ? 'input-error' : ''}
          />
          {errors.location && <span className="error-text">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Include color, brand, stickers, or any identifying marks..."
            className={errors.description ? 'input-error' : ''}
          />
          {errors.description && <span className="error-text">{errors.description}</span>}
        </div>
        <div className="form-group">
  <label>Upload Item Photograph</label>

  <div className="image-upload-actions">
    <label htmlFor="cameraInput" className="btn btn-primary">
      📷 Take Photo
    </label>

    <label htmlFor="galleryInput" className="btn btn-secondary">
      🖼️ Upload from Gallery
    </label>
  </div>

  <input
    id="cameraInput"
    type="file"
    accept="image/*"
    capture="environment"
    onChange={handleImageChange}
    hidden
  />

  <input
    id="galleryInput"
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    hidden
  />

  {imagePreview && (
    <div className="image-preview">
      <img
        src={imagePreview}
        alt="Selected item preview"
        style={{
          width: '200px',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '12px',
          marginTop: '15px',
        }}
      />

      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => setImagePreview('')}
      >
        Remove Photo
      </button>
    </div>
  )}
</div>

        <div className="form-group">
          <label htmlFor="contact">Contact Information *</label>
          <input
            id="contact"
            name="contact"
            type="text"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Campus email or phone number"
            className={errors.contact ? 'input-error' : ''}
          />
          {errors.contact && <span className="error-text">{errors.contact}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Submit Lost Item Report
          </button>
          <Link to="/browse" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}