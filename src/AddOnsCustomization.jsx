import React from 'react';
import './styles/addOnsCustomization.css';

const CustomizationSection = () => {
  const features = [
    "Company logo at your door",
    "Private internet line",
    "Access control for your team",
    "Dedicated meeting room (on request)",
    "Layout customisation for seating and storage",
    "Add-ons like whiteboards, screens, and shelving"
  ];

  return (
    <div className="customization-section">
      {/* Decorative background elements */}
      <div className="circle-top-right"></div>
      <div className="circle-bottom-left"></div>

      <div className="customization-container">
        <div className="customization-heading-wrapper">
          <h2 className="customization-heading">Make the space your own, without any of the hassle</h2>
        </div>
        
        <div className="heading-underline"></div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(225, 82, 82, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
              }}
            >
              <div className="card-top-bar"></div>
              <div className="feature-content">
                <div className="pulse-dot"></div>
                <span className="feature-text">{feature}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizationSection;
