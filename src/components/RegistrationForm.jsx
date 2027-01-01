
import React, { useState } from 'react';

function RegistrationForm() {

  // Store form data
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phoneno: ''
  });

  // Store validation errors
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate form fields
  const validateForm = () => {

    let newErrors = {};

    // First Name Validation
    if (!formData.firstname.trim()) {
      newErrors.firstname = 'First name is required';
    }else if (formData.firstname.trim().length < 3) {
      newErrors.firstname = 'First name must be at least 3 characters';
    }else if (!/^[a-zA-Z ]+$/.test(formData.firstname.trim())) {
      newErrors.firstname = 'Only letters are allowed';
    }

    // Last Name Validation
    if (!formData.lastname.trim()) {
      newErrors.lastname = 'Last name is required';
    } else if (!/^[a-zA-Z ]+$/.test(formData.lastname.trim())) {
      newErrors.lastname = 'Only letters are allowed';
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Enter a valid email address';
    }

    // Phone Number Validation
    if (!formData.phoneno.trim()) {
      newErrors.phoneno = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phoneno.trim())) {
      newErrors.phoneno = 'Phone number must contain 10 digits';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert('Form submitted successfully!');

      console.log('Form Data:', formData);

      setFormData({
        firstname: '',
        lastname: '',
        email: '',
        phoneno: ''
      });
    }
  };

  return (
    <div className="form-container">

      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        {/* First Name */}
        <div className="form-group">
          <label>First Name</label>

          <input
            type="text"
            name="firstname"
            placeholder="Enter first name"
            value={formData.firstname}
            onChange={handleChange}
          />

          <p className="error">{errors.firstname}</p>
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label>Last Name</label>

          <input
            type="text"
            name="lastname"
            placeholder="Enter last name"
            value={formData.lastname}
            onChange={handleChange}
          />

          <p className="error">{errors.lastname}</p>
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>

          <input
            type="text"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          <p className="error">{errors.email}</p>
        </div>

        {/* Phone Number */}
        <div className="form-group">
          <label>Phone Number</label>

          <input
            type="text"
            name="phoneno"
            placeholder="Enter 10 digit phone number"
            value={formData.phoneno}
            onChange={handleChange}
          />

          <p className="error">{errors.phoneno}</p>
        </div>

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default RegistrationForm;
