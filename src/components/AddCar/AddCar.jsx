import React, { useState } from 'react';
import './AddCar.css';

const AddCar = () => {
  const [formData, setFormData] = useState({
    brand: '',
    year: '',
    fuel: '',
    transmission: '',
    kmDriven: '',
    owners: '1st',
    title: '',
    description: '',
    price: '',
    state: '',
    city: '',
    neighbourhood: '',
    name: '',
    phoneNumber: '+911111111111'
  });

  const [errors, setErrors] = useState({});
  const [photos, setPhotos] = useState([]);

  const fuelOptions = ['CNG & Hybrids', 'Diesel', 'Electric', 'LPG', 'Petrol'];
  const transmissionOptions = ['Automatic', 'Manual'];
  const ownerOptions = ['1st', '2nd', '3rd', '4th', '4+'];

  // Character limits
  const characterLimits = {
    kmDriven: 6,
    title: 70,
    description: 4096,
    name: 30
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Check character limit before updating
    if (characterLimits[name] && value.length > characterLimits[name]) {
      return; // Don't update if exceeds limit
    }
    
    // For price field, check maximum value
    if (name === 'price' && value && parseInt(value) > 100000000) {
      return; // Don't update if exceeds price limit
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFuelSelect = (fuel) => {
    setFormData(prev => ({ ...prev, fuel }));
    if (errors.fuel) setErrors(prev => ({ ...prev, fuel: '' }));
  };

  const handleTransmissionSelect = (transmission) => {
    setFormData(prev => ({ ...prev, transmission }));
    if (errors.transmission) setErrors(prev => ({ ...prev, transmission: '' }));
  };

  const handleOwnerSelect = (owner) => {
    setFormData(prev => ({ ...prev, owners: owner }));
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    if (photos.length + files.length <= 20) {
      setPhotos(prev => [...prev, ...files]);
      if (errors.photos) setErrors(prev => ({ ...prev, photos: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.brand) newErrors.brand = 'Brand is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.fuel) newErrors.fuel = 'Fuel type is required';
    if (!formData.transmission) newErrors.transmission = 'Transmission is required';
    if (!formData.kmDriven) newErrors.kmDriven = 'KM driven is required';
    
    // Title validation with minimum length check
    if (!formData.title) {
      newErrors.title = 'Ad title is required';
    } else if (formData.title.length < 10) {
      newErrors.title = 'A minimum length of 10 characters is required. Please edit the field.';
    }
    
    // Description validation with minimum length check
    if (!formData.description) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'A minimum length of 10 characters is required. Please edit the field.';
    }
    
    // Price validation
    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (parseInt(formData.price) > 100000000) {
      newErrors.price = 'Price has a maximum value of 100000000.';
    }
    
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.neighbourhood) newErrors.neighbourhood = 'Neighbourhood is required';
    if (!formData.name) newErrors.name = 'Name is required';
    if (photos.length === 0) newErrors.photos = 'At least one photo is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validateForm()) {
  //     console.log('Form submitted:', formData, photos);
  //     // Submit form logic here
  //     alert('Car added successfully!');
  //   }
  // };

  const handleSubmit = (e) => {
  e.preventDefault();
  if (validateForm()) {
    console.log('Form submitted:', formData, photos);

    // Convert photos to base64 strings
    const convertPhotosToBase64 = (files) => {
      return Promise.all(
        files.map(file => {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        })
      );
    };

    convertPhotosToBase64(photos).then(base64Photos => {
      const carData = {
        ...formData,
        photos: base64Photos,
        timestamp: new Date().toISOString()
      };

      // Save to localStorage
      const existingCars = JSON.parse(localStorage.getItem('cars')) || [];
      existingCars.push(carData);
      localStorage.setItem('cars', JSON.stringify(existingCars));

      alert('Car added successfully!');
    }).catch(err => {
      console.error("Failed to convert photos:", err);
      alert("Failed to save car due to image processing error.");
    });
  }
};


  const handleDeletePhoto = (indexToDelete) => {
  setPhotos(prev => prev.filter((_, index) => index !== indexToDelete));
};

  // Character count display helper
  const getCharacterCount = (field) => {
    const current = formData[field]?.length || 0;
    const limit = characterLimits[field];
    return `${current} / ${limit}`;
  };

  return (
    <div className="add-car-form">
      <form onSubmit={handleSubmit} className="car-form">
        {/* INCLUDE DETAILS */}
        <div className="form-section">
          <h3 className="section-title">INCLUDE DETAILS</h3>

          {/* Brand */}
          <div className="form-group">
            <label className="form-label">Brand *</label>
            <select
              name="brand"
              value={formData.brand}
              onChange={handleInputChange}
              className={`form-select ${errors.brand ? 'error' : ''}`}
            >
              <option value="">Select Brand</option>
              <option value="maruti">Maruti Suzuki</option>
              <option value="hyundai">Hyundai</option>
              <option value="tata">Tata</option>
              <option value="honda">Honda</option>
              <option value="toyota">Toyota</option>
            </select>
            {errors.brand && <span className="error-text">{errors.brand}</span>}
          </div>

          {/* Year */}
          <div className="form-group">
            <label className="form-label">Year *</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleInputChange}
              className={`form-input ${errors.year ? 'error' : ''}`}
              placeholder="Enter year"
              min="1980"
              max="2025"
            />
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>

          {/* Fuel */}
          <div className="form-group">
            <label className="form-label">Fuel *</label>
            <div className="button-group">
              {fuelOptions.map(fuel => (
                <button
                  key={fuel}
                  type="button"
                  onClick={() => handleFuelSelect(fuel)}
                  className={`option-btn ${formData.fuel === fuel ? 'selected' : ''}`}
                >
                  {fuel}
                </button>
              ))}
            </div>
            {errors.fuel && <span className="error-text">{errors.fuel}</span>}
          </div>

          {/* Transmission */}
          <div className="form-group">
            <label className="form-label">Transmission *</label>
            <div className="button-group">
              {transmissionOptions.map(trans => (
                <button
                  key={trans}
                  type="button"
                  onClick={() => handleTransmissionSelect(trans)}
                  className={`option-btn ${formData.transmission === trans ? 'selected' : ''}`}
                >
                  {trans}
                </button>
              ))}
            </div>
            {errors.transmission && <span className="error-text">{errors.transmission}</span>}
          </div>

          {/* KM Driven */}
          <div className="form-group">
            <label className="form-label">KM driven *</label>
            <input
              type="number"
              name="kmDriven"
              value={formData.kmDriven}
              onChange={handleInputChange}
              className={`form-input ${errors.kmDriven ? 'error' : ''}`}
              placeholder="Enter kilometers driven"
            />
            <div className="char-count">{getCharacterCount('kmDriven')}</div>
            {errors.kmDriven && <span className="error-text">{errors.kmDriven}</span>}
          </div>

          {/* Owners */}
          <div className="form-group">
            <label className="form-label">No. of Owners *</label>
            <div className="button-group">
              {ownerOptions.map(owner => (
                <button
                  key={owner}
                  type="button"
                  onClick={() => handleOwnerSelect(owner)}
                  className={`option-btn ${formData.owners === owner ? 'selected' : ''}`}
                >
                  {owner}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="form-group">
            <label className="form-label">Ad title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="Mention the key features of your item"
              maxLength="70"
            />
            <div className="char-count">{getCharacterCount('title')}</div>
            {errors.title && <div className="error-text">{errors.title}</div>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Include condition, features and reason for selling"
              maxLength="4096"
              rows="6"
            ></textarea>
            <div className="char-count">{getCharacterCount('description')}</div>
            {errors.description && <div className="error-text">{errors.description}</div>}
          </div>
        </div>

        {/* SET A PRICE */}
        <div className="form-section">
          <h3 className="section-title">SET PRICE</h3>
          <div className="form-group">
            <label className="form-label">Price*</label>
            <div className="price-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className={`form-input price-input ${errors.price ? 'error' : ''}`}
                placeholder="Enter price"
              />
            </div>
            {errors.price && <div className="error-text">{errors.price}</div>}
          </div>
        </div>

        {/* UPLOAD PHOTOS */}
        <div className="form-section">
          <h3 className="section-title">UPLOAD UP TO 20 PHOTOS</h3>
          <div className="photo-grid">
            <label className="photo-upload-btn">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                style={{ display: 'none' }}
              />
              <div className="upload-icon">📷</div>
              <span>Add Photo</span>
            </label>

            {/* Preview uploaded photos */}
            {photos.map((photo, index) => (
              <div key={index} className="photo-preview">
                <img src={URL.createObjectURL(photo)} alt={`car-${index}`} />
                <button
                  type="button"
                  className="delete-photo-btn"
                  onClick={() => handleDeletePhoto(index)}
              >
                  ✕
              </button>
            </div>
            ))}

            {/* Remaining empty slots */}
            {Array.from({ length: 20 - photos.length }, (_, i) => (
              <div key={i} className="photo-placeholder">
                <div className="upload-icon">📷</div>
              </div>
            ))}
          </div>
          {errors.photos && <span className="error-text">{errors.photos}</span>}
        </div>

        {/* LOCATION */}
        <div className="form-section">
          <h3 className="section-title">CONFIRM YOUR LOCATION</h3>
          <div className="location-tabs">
            <button type="button" className="tab-btn active">LIST</button>
            <button type="button" className="tab-btn">CURRENT LOCATION</button>
          </div>

          <div className="form-group">

            <label className="form-label">State *</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className={`form-select ${errors.state ? 'error' : ''}`}
            >
              <option value="">Select State</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="delhi">Delhi</option>
              <option value="karnataka">Karnataka</option>
              <option value="gujarat">Gujarat</option>
              <option value="rajasthan">Rajasthan</option>
            </select>
            {errors.state && <div className="error-text mandatory-text">This field is mandatory</div>}
          </div>

          
  {/* City */}
  <div className="form-group">
    <label className="form-label">City *</label>
    <select
      name="city"
      value={formData.city}
      onChange={handleInputChange}
      className={`form-select ${errors.city ? 'error' : ''}`}
    >
      <option value="">Select City</option>
      <option value="mumbai">Mumbai</option>
      <option value="pune">Pune</option>
      <option value="bangalore">Bangalore</option>
      <option value="ahmedabad">Ahmedabad</option>
      <option value="jaipur">Jaipur</option>
    </select>
    {errors.city && <div className="error-text mandatory-text">This field is mandatory</div>}
  </div>

  {/* Neighbourhood */}
  <div className="form-group">
    <label className="form-label">Neighbourhood *</label>
    <select
      name="neighbourhood"
      value={formData.neighbourhood}
      onChange={handleInputChange}
      className={`form-select ${errors.neighbourhood ? 'error' : ''}`}
    >
      <option value="">Select Neighbourhood</option>
      <option value="andheri">Andheri</option>
      <option value="baner">Baner</option>
      <option value="koramangala">Koramangala</option>
      <option value="navrangpura">Navrangpura</option>
      <option value="malviya_nagar">Malviya Nagar</option>
    </select>
    {errors.neighbourhood && <div className="error-text mandatory-text">This field is mandatory</div>}
  </div>
        </div>

        {/* REVIEW YOUR DETAILS */}
        <div className="form-section">
          <h3 className="section-title">REVIEW YOUR DETAILS</h3>
          <div className="profile-section">
            <div className="profile-avatar">
              <div className="avatar-icon">🦆</div>
            </div>
            <div className="profile-info">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="Enter your name"
                  maxLength="30"
                />
                <div className="char-count">{getCharacterCount('name')}</div>
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
            </div>
          </div>
          <div className="phone-section">
            <span className="phone-label">Your phone number</span>
            <span className="phone-number">{formData.phoneNumber}</span>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button type="submit" className="post-btn">
          POST NOW
        </button>
      </form>
    </div>
  );
};

export default AddCar;