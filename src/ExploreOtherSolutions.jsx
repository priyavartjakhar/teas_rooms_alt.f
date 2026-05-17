// src/components/ExploreOtherSolutions.jsx
import React from 'react';
import './styles/exploreOtherSolutions.css';
import { FaUserTie, FaBuilding } from 'react-icons/fa';

const options = [
  {
    title: 'Director Cabin',
    description: 'For solo founders or consultants',
    icon: <FaUserTie className="eos-icon" />,
    link: 'https://www.altfcoworking.com/workspace-solutions/private-office/director-cabins/' // Replace with your actual path
  },
  {
    title: 'Office Suite',
    description: 'For ten or more with a private meeting room',
    icon: <FaBuilding className="eos-icon" />,
    link: 'https://www.altfcoworking.com/workspace-solutions/private-office/office-suites/' // Replace with your actual path
  },
];

const ExploreOtherSolutions = () => {
  return (
    <section className="eos-section">
      <div className="eos-container">
        <h2 className="eos-title">Looking for something else? </h2>
        <p className="eos-subtext">Check out other private office formats:</p>
        <div className="eos-grid">
          {options.map((option, index) => (
            <div className="eos-card" key={index}>
              <div className="eos-icon-wrapper">{option.icon}</div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <a href={option.link} className="eos-link">
                Learn More <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreOtherSolutions;
