import { useState, useEffect } from 'react';
import { createPlaceholderImage } from '../utils/sampleData';
import './ReportForm.css';

const CATEGORIES = ['Electronics', 'Books', 'ID Cards', 'Accessories', 'Others'];

const INITIAL_FORM_STATE = {
  name: '',
  category: 'Electronics',
  description: '',
  location: '',
  date: '',
  studentName: '',
  contact: '',
  image: '',
};

function ReportForm({ reportType, onAddItem, onCancel }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [imageFileName, setImageFileName] = useState('');

  const isLost = reportType === 'lost';
  const formHeading = isLost ? 'Report a Lost Item' : 'Report a Found Item';
  const locationLabel = isLost
    ? 'Location Where Item Was Lost'
    : 'Location Where Item Was Found';
  const dateLabel = isLost ? 'Date Lost' : 'Date Found';

  // Reset form fields when switching between Lost and Found forms
  useEffect(() => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setImageFileName('');
  }, [reportType]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error as user edits it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  // Convert uploaded image into Base64 string so it persists in LocalStorage
  function handleImageUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image: 'Please select a valid image file (PNG, JPG, WEBP).',
      }));
      return;
    }

    // Keep images under 1.5 MB so browser LocalStorage quota is respected
    if (file.size > 1.5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: 'Image size must be under 1.5 MB for LocalStorage.',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
      setImageFileName(file.name);
      setErrors((prev) => ({ ...prev, image: '' }));
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage() {
    setFormData((prev) => ({ ...prev, image: '' }));
    setImageFileName('');
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required.';
    }
    if (!formData.category) {
      newErrors.category = 'Please choose a category.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      newErrors.description = 'Please enter a description (at least 10 characters).';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required.';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required.';
    }
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required.';
    }

    const contactValue = formData.contact.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s-]{8,15}$/;
    if (!contactValue) {
      newErrors.contact = 'Contact email or phone number is required.';
    } else if (!emailPattern.test(contactValue) && !phonePattern.test(contactValue)) {
      newErrors.contact = 'Enter a valid email address or phone number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const fallbackImage = createPlaceholderImage(
      formData.name.trim(),
      isLost ? '#dbeafe' : '#e0f2fe',
      '#1d4ed8'
    );

    const newItem = {
      id: `item-${Date.now()}`,
      name: formData.name.trim(),
      category: formData.category,
      status: reportType,
      isReturned: false,
      description: formData.description.trim(),
      location: formData.location.trim(),
      date: formData.date,
      studentName: formData.studentName.trim(),
      contact: formData.contact.trim(),
      image: formData.image || fallbackImage,
      createdAt: Date.now(),
    };

    const saved = onAddItem(newItem);
    if (saved) {
      setFormData(INITIAL_FORM_STATE);
      setImageFileName('');
      setErrors({});
    }
  }

  return (
    <section className="report-form-section">
      <div className="report-form-card">
        <div className="report-form-header">
          <span className={`badge badge-${reportType}`}>
            {isLost ? 'Lost Report' : 'Found Report'}
          </span>
          <h2>{formHeading}</h2>
          <p>
            Fill out the details below so fellow students on campus can help{' '}
            {isLost ? 'locate your item.' : 'return this item to its owner.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="report-form">
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="item-name">Item Name *</label>
              <input
                id="item-name"
                name="name"
                type="text"
                placeholder="e.g. Blue Backpack, Scientific Calculator"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="item-category">Category *</label>
              <select
                id="item-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="field-error">{errors.category}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="item-location">{locationLabel} *</label>
              <input
                id="item-location"
                name="location"
                type="text"
                placeholder="e.g. Library 1st Floor, Block A Canteen"
                value={formData.location}
                onChange={handleChange}
              />
              {errors.location && (
                <span className="field-error">{errors.location}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="item-date">{dateLabel} *</label>
              <input
                id="item-date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="student-name">Student Name *</label>
              <input
                id="student-name"
                name="studentName"
                type="text"
                placeholder="Enter your full name"
                value={formData.studentName}
                onChange={handleChange}
              />
              {errors.studentName && (
                <span className="field-error">{errors.studentName}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-info">Contact Email or Phone *</label>
              <input
                id="contact-info"
                name="contact"
                type="text"
                placeholder="e.g. student@college.edu or +91 9876543210"
                value={formData.contact}
                onChange={handleChange}
              />
              {errors.contact && (
                <span className="field-error">{errors.contact}</span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="item-description">Description *</label>
            <textarea
              id="item-description"
              name="description"
              rows="4"
              placeholder="Include color, brand, unique marks, or contents..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="item-image">Upload Item Image (Optional)</label>
            <input
              id="item-image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
            {errors.image && <span className="field-error">{errors.image}</span>}

            {formData.image && (
              <div className="image-preview-box">
                <img
                  src={formData.image}
                  alt="Uploaded preview"
                  className="image-preview"
                />
                <div className="image-preview-meta">
                  <span>{imageFileName || 'Image ready'}</span>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleRemoveImage}
                  >
                    Remove Image
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit {isLost ? 'Lost' : 'Found'} Report
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ReportForm;
