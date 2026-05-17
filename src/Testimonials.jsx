// src/components/Testimonials.jsx
import React from 'react';
import './styles/testimonials.css';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    quote:
      "We moved our operations team here last year. It’s the first time we’ve felt like we have a real HQ without needing to set up one.",
    name: "Divya Jindal",
    title: "Co-founder, Ekdo",
  },
  {
    quote:
      "Our productivity jumped the day we moved in. The privacy helped and we didn’t spend a rupee on setup.",
    name: "Karan S.",
    title: "Partner, Inditech Finance",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-quote">
                <FaQuoteLeft className="testimonial-quote-icon" />
                {t.quote}
              </div>
              <p className="testimonial-author">
                — {t.name}, <span>{t.title}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
