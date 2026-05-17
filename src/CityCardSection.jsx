import React from 'react';
import './styles/cityCardSection.css';

import delhiImg from './assets/images/delhi.png';
import hyderabadImg from './assets/images/hyderabad.png';
import gurgaonImg from './assets/images/gurugram.png';
import noidaImg from './assets/images/cabin-range.jpg';

const cityData = [
  { name: 'Delhi', image: delhiImg },
  { name: 'Hyderabad', image: hyderabadImg },
  { name: 'Gurgaon', image: gurgaonImg },
  { name: 'Noida', image: noidaImg },
];

const CityCardSection = () => {
  const handleCardClick = (cityName) => {
    const url = `https://example.com/cities/${cityName.toLowerCase()}`;
    window.open(url, '_blank');
  };

  return (
    <section className="city-section">
      <div className="city-container">
        <h2 className="city-heading">Private team rooms now available in</h2>
        <div className="city-grid">
          {cityData.map((city, index) => (
            <div
              key={index}
              className="city-card"
              onClick={() => handleCardClick(city.name)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${city.name} centres`}
              style={{ backgroundImage: `url(${city.image})` }}
            >
              <div className="city-overlay">
                <h3>{`${city.name}`}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CityCardSection;
