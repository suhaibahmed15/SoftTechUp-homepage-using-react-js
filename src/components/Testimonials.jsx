import React from 'react';
import './Testimonials.css';

const testimonials = [
  { name: 'Rizwan Sheikh', feedback: 'This platform revolutionized our workflow!' },
  { name: 'Marc Benioff', feedback: 'Highly efficient and reliable service.' },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <div className="testimonial-cards">
        {testimonials.map((t, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{t.feedback}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
