// src/components/KeyFeatures.jsx
import React from 'react';
import './styles/keyFeatures.css';
import {
  FaLock,
  FaWifi,
  FaChair,
  FaPaintBrush,
  FaBroom,
  FaUsers,
  FaCalendarAlt,
  FaBolt
} from 'react-icons/fa';

const features = [
  { icon: <FaLock className="kf-icon" />, text: "Private lockable offices" },
  { icon: <FaWifi className="kf-icon" />, text: "Fast internet that actually works" },
  { icon: <FaChair className="kf-icon" />, text: "Ergonomic furniture and plug and play setup" },
  { icon: <FaPaintBrush className="kf-icon" />, text: "Custom branding options" },
  { icon: <FaBroom className="kf-icon" />, text: "Daily housekeeping included" },
  { icon: <FaUsers className="kf-icon" />, text: "Access to meeting rooms, lounges, breakout zones" },
  { icon: <FaCalendarAlt className="kf-icon" />, text: "Flexible plans from one to twelve months" },
  { icon: <FaBolt className="kf-icon" />, text: "Power backup and air conditioning at all times" },
];

const KeyFeatures = () => {
  return (
    <section className="kf-section">
      <div className="kf-container">
        <h2>Everything you need to get working, nothing you don’t</h2>
        <div className="kf-grid">
          {features.map((feature, index) => (
            <div className="kf-item" key={index}>
              {feature.icon}
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
