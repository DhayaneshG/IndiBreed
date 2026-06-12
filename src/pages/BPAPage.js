import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./BPApage.css";

// TextInput Component
const TextInput = ({ label, placeholder, required, value, onChange, children }) => (
  <div className="form-group">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
    />
    {children && <div className="helper-link">{children}</div>}
  </div>
);

// SelectInput Component
const SelectInput = ({ label, options, required, value, onChange }) => (
  <div className="form-group">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <select value={value} onChange={onChange} required={required}>
      <option value="">Select {label}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const BPApage = () => {
  const navigate = useNavigate();
  const location = useLocation(); // to get state from navigation
  const { breed } = useParams(); // to get breed from URL param

  const prefilledBreed = location.state?.prefilledBreed || "";

  const [formData, setFormData] = useState({
    ownerId: "",
    earTag: "",
    cattleBreed: prefilledBreed,
    cattleName: "",
    cattleType: "",
    cattleSex: "",
    cattleAge: "",
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auto-fill breed from URL param if present
  useEffect(() => {
    if (breed) {
      const formattedBreed = breed.charAt(0).toUpperCase() + breed.slice(1);
      setFormData(prev => ({ ...prev, cattleBreed: formattedBreed }));
    }
  }, [breed]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Animal registered successfully!");
  };

  return (
    <div className="bpa-page">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="menu-header" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>
        {sidebarOpen && (
          <div className="menu-items">
            <button onClick={() => navigate("/")}>Upload Image</button>
            <button onClick={() => navigate("/species-guide")}>Species Guide</button>
          </div>
        )}
      </aside>

      <div className="main-content">
        <header className="header">
          <div className="logo">Bharat Pashudhan</div>
          <div className="right-logo">NDDB Dairy</div>
        </header>

        <div className="container">
          <h1 className="page-title">Animal Registration</h1>

          <form className="animal-form" onSubmit={handleSubmit}>
            <TextInput
              label="Owner ID"
              placeholder="Enter Owner ID"
              required={true}
              value={formData.ownerId}
              onChange={(e) => handleChange({ target: { name: "ownerId", value: e.target.value } })}
            />

            <TextInput
              label="Animal Ear tag Number"
              placeholder="Enter Ear Tag Number"
              required={false}
              value={formData.earTag}
              onChange={(e) => handleChange({ target: { name: "earTag", value: e.target.value } })}
            />

            <SelectInput
              label="Cattle Type"
              options={["Cow", "Buffalo"]}
              required={true}
              value={formData.cattleType}
              onChange={(e) => handleChange({ target: { name: "cattleType", value: e.target.value } })}
            />

            <TextInput
              label="Cattle Breed"
              placeholder="Enter Breed"
              required={true}
              value={formData.cattleBreed}
              onChange={(e) => setFormData(prev => ({ ...prev, cattleBreed: e.target.value }))}
            >
              <a href="/" className="helper-link-text">If you don’t know, click here</a>
            </TextInput>

            <TextInput
              label="Cattle Name"
              placeholder="Enter Name"
              required={false}
              value={formData.cattleName}
              onChange={(e) => handleChange({ target: { name: "cattleName", value: e.target.value } })}
            />

            <SelectInput
              label="Cattle Sex"
              options={["Male", "Female"]}
              required={false}
              value={formData.cattleSex}
              onChange={(e) => handleChange({ target: { name: "cattleSex", value: e.target.value } })}
            />

            <SelectInput
              label="Cattle Age"
              options={["<1 year", "1-3 years", "3-5 years", "5+ years"]}
              required={true}
              value={formData.cattleAge}
              onChange={(e) => handleChange({ target: { name: "cattleAge", value: e.target.value } })}
            />

            <button type="submit" className="submit-button">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BPApage;
