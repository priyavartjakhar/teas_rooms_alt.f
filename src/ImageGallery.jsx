import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Loader,
} from 'lucide-react';
import './styles/imageGallery.css';

import img1 from './assets/images/826A6435.jpg';
import img2 from './assets/images/826A6441.png';
import img3 from './assets/images/826A6666.jpg';
import img4 from './assets/images/826A6677-2.jpg';
import img5 from './assets/images/altf.JPG';

const galleryImages = [
  { src: img1 },
  { src: img2 },
  { src: img3 },
  { src: img4 },
  { src: img5 },
];

const ImageGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenIndex, setFullscreenIndex] = useState(0);
  const [loadingStates, setLoadingStates] = useState({});

  const scrollRef = useRef(null);
  const autoScrollRef = useRef(null);

  const totalImages = galleryImages.length;
  const cardsInView = 3;

  const infiniteGalleryImages = [
    ...galleryImages.slice(totalImages - cardsInView),
    ...galleryImages,
    ...galleryImages.slice(0, cardsInView),
  ];

  useEffect(() => {
    const initialLoadingStates = infiniteGalleryImages.reduce((acc, _, index) => {
      acc[index] = true;
      return acc;
    }, {});
    setLoadingStates(initialLoadingStates);

    const container = scrollRef.current;

    const pauseAutoScroll = () => clearInterval(autoScrollRef.current);
    const resumeAutoScroll = () => {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = setInterval(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 3000);
    };

    if (container) {
      container.addEventListener('mouseenter', pauseAutoScroll);
      container.addEventListener('mouseleave', resumeAutoScroll);
    }

    resumeAutoScroll();

    return () => {
      clearInterval(autoScrollRef.current);
      if (container) {
        container.removeEventListener('mouseenter', pauseAutoScroll);
        container.removeEventListener('mouseleave', resumeAutoScroll);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = 300;
      const targetScrollPosition = (currentIndex + cardsInView) * cardWidth;

      scrollRef.current.scrollTo({
        left: targetScrollPosition,
        behavior: 'smooth',
      });

      const handleScrollEnd = () => {
        if (currentIndex >= totalImages) {
          scrollRef.current.scrollTo({ left: cardsInView * cardWidth, behavior: 'instant' });
          setCurrentIndex(0);
        } else if (currentIndex < 0) {
          scrollRef.current.scrollTo({ left: (totalImages + cardsInView - 1) * cardWidth, behavior: 'instant' });
          setCurrentIndex(totalImages - 1);
        }
      };

      const scrollTimeout = setTimeout(handleScrollEnd, 500);
      return () => clearTimeout(scrollTimeout);
    }
  }, [currentIndex, totalImages, cardsInView]);

  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleFullscreenNav('next');
      else if (e.key === 'ArrowLeft') handleFullscreenNav('prev');
      else if (e.key === 'Escape') closeFullscreen();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const handlePrevious = () => setCurrentIndex((prev) => prev - 1);
  const handleNext = () => setCurrentIndex((prev) => prev + 1);

  const openFullscreen = (index) => {
    const originalIndex = (index - cardsInView + totalImages) % totalImages;
    setFullscreenIndex(originalIndex);
    setIsFullscreen(true);
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
  };
  

  const handleFullscreenNav = (direction) => {
    if (direction === 'next') {
      setFullscreenIndex((prev) => (prev + 1) % totalImages);
    } else {
      setFullscreenIndex((prev) => (prev - 1 + totalImages) % totalImages);
    }
  };

  const handleTouchStart = (e) => {
    const startX = e.touches[0].clientX;
    const handleTouchMove = (moveEvent) => {
      const endX = moveEvent.touches[0].clientX;
      const distance = startX - endX;
      const threshold = 50;
      if (distance > threshold) {
        handleNext();
        window.removeEventListener('touchmove', handleTouchMove);
      } else if (distance < -threshold) {
        handlePrevious();
        window.removeEventListener('touchmove', handleTouchMove);
      }
    };
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', () => window.removeEventListener('touchmove', handleTouchMove), { once: true });
  };
  
  const handleImageLoad = (index) => setLoadingStates((prev) => ({ ...prev, [index]: false }));
  const handleImageError = (index) => {
    console.error(`Error loading image at index ${index}`);
    setLoadingStates((prev) => ({ ...prev, [index]: false }));
  };

  return (
    <>
      <section className="gallery-section">
        <div className="gallery-container">
          <div className="gallery-header">
            <h2 className="gallery-title">
              <span className="title-main">See the Space</span>
            </h2>
            <div className="gallery-controls">
              <button onClick={handlePrevious} className="control-btn" title="Previous">
                <ChevronLeft size={18} />
              </button>
              <button onClick={handleNext} className="control-btn" title="Next">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="gallery-wrapper">
            <div
              className="scroll-container"
              ref={scrollRef}
              onTouchStart={handleTouchStart}
            >
              {infiniteGalleryImages.map((img, index) => (
                <div
                  key={index}
                  className={`gallery-card ${index === currentIndex + cardsInView ? 'active' : ''}`}
                  onClick={() => openFullscreen(index)}
                >
                  <div className="card-image">
                    {loadingStates[index] && (
                      <div className="skeleton-loader">
                        <Loader className="loader-icon" size={24} />
                      </div>
                    )}
                    <img
                      src={img.src}
                      alt=""
                      loading="lazy"
                      onLoad={() => handleImageLoad(index)}
                      onError={() => handleImageError(index)}
                      style={{ opacity: loadingStates[index] ? 0 : 1 }}
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <Maximize2 size={24} />
                        <span className="overlay-text">Click to Open</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="progress-indicators">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`indicator ${index === (currentIndex % totalImages + totalImages) % totalImages ? 'active' : ''}`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
      {isFullscreen && (
        <div
          className="fullscreen-modal"
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Image View"
        >
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={closeFullscreen}
              aria-label="Close Fullscreen"
            >
              <X size={24} />
            </button>
            <button
              className="modal-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                handleFullscreenNav('prev');
              }}
              aria-label="Previous Image"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              className="modal-nav next"
              onClick={(e) => {
                e.stopPropagation();
                handleFullscreenNav('next');
              }}
              aria-label="Next Image"
            >
              <ChevronRight size={32} />
            </button>

            <div className="modal-image-container">
              <img
                src={galleryImages[fullscreenIndex].src}
                alt=""
                draggable={false}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;