import React, { useEffect, useRef, useState } from 'react';
import './styles/bestSuitedFor.css';
import { FaUserTie, FaUsers, FaHome, FaCoffee, FaBrain, FaHeadphones, FaFileSignature, FaChartLine } from 'react-icons/fa';

import collage1 from './assets/images/IMG_5531.png';
import collage2 from './assets/images/7.png';
import collage3 from './assets/images/ALT-F -  202.png';
import collage4 from './assets/images/IMG_5602.png';

const BestSuitedFor = () => {
  const itemRefs = useRef([]);
  const [isHomeIcon, setIsHomeIcon] = useState(true);
  const [isFounderIcon, setIsFounderIcon] = useState(true);
  const [isNoiseIcon, setIsNoiseIcon] = useState(true);
  const [isScalingIcon, setIsScalingIcon] = useState(true);
  const [popupImage, setPopupImage] = useState(null);

  const collageImages = [
    { src: collage1, title: 'Breakout Area' },
    { src: collage2, title: 'Team Room' },
    { src: collage3, title: 'Team Room' },
    { src: collage4, title: 'Lounge Area' },
  ];

  const openImagePopup = (img) => setPopupImage(img);
  const closePopup = () => setPopupImage(null);

  const goLeft = () => {
    const index = collageImages.findIndex(i => i.src === popupImage);
    const prevIndex = (index - 1 + collageImages.length) % collageImages.length;
    setPopupImage(collageImages[prevIndex].src);
  };

  const goRight = () => {
    const index = collageImages.findIndex(i => i.src === popupImage);
    const nextIndex = (index + 1) % collageImages.length;
    setPopupImage(collageImages[nextIndex].src);
  };

  useEffect(() => {
    const toggle = setInterval(() => {
      setIsHomeIcon(prev => !prev);
      setIsFounderIcon(prev => !prev);
      setIsNoiseIcon(prev => !prev);
      setIsScalingIcon(prev => !prev);
    }, 700);
    return () => clearInterval(toggle);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const icons = entry.target.querySelectorAll('.icon-sequence');
            icons.forEach((icon, i) => {
              icon.classList.remove('visible');
              void icon.offsetWidth;
              icon.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    itemRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: [
        <FaUsers key="2" className="fa-building" />
      ],
      text: "A founder building a focused team"
    },
    {
      icon: [
        <FaCoffee key="2" className="fa-building" />
      ],
      text: "Moving your business out of a home or café"
    },
    {
      icon: [
      <FaHeadphones key="2" className="fa-building" />
      ],
      text: "Done with noisy open workspaces"
    },
    {
      icon: [
        <FaFileSignature key="1" className="fa-building" />
      ],
      text: "Scaling but not ready to sign a three year lease"
    }
  ];

  return (
    <section className="bsf-wrapper">
      <div className="bsf-inner bsf-grid-2">
        <div className="bsf-collage order-1">
          {collageImages.map((item, index) => (
            <div key={index} className="bsf-collage-item" onClick={() => openImagePopup(item.src)}>
              <img src={item.src} alt={item.title} />
              <div className="bsf-collage-overlay">
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bsf-content order-2">
          <h2 className="bsf-heading">Best Suited For</h2>
          <p className="bsf-subtext">Made for teams that want the perks of a premium office<br />without the chaos of running one</p>
          <p className="bsf-subtext">Perfect if you're:</p>
          <ul className="bsf-feature-list">
            {features.map((item, idx) => (
              <li key={idx} className="bsf-feature-item" ref={el => (itemRefs.current[idx] = el)}>
                <span className="bsf-icon">
                  {item.icon.map((icon, iconIndex) => (
                    <span key={iconIndex} className="icon-sequence" style={{ transitionDelay: `${iconIndex * 0.2}s` }}>
                      {icon}
                    </span>
                  ))}
                </span>
                <span className="bsf-text">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {popupImage && (
        <div className="bsf-popup">
          <button className="bsf-close-btn" onClick={closePopup}>×</button>
          <button className="bsf-nav-btn left" onClick={goLeft}>‹</button>
          <img src={popupImage} alt="Popup" />
          <button className="bsf-nav-btn right" onClick={goRight}>›</button>
        </div>
      )}
    </section>
  );
};

export default BestSuitedFor;
