import React from 'react';
import './Features.css';

const features = [
  'AI-Powered Insights',
  'Secure Cloud Infrastructure',
  'Automated Workflows',
  'Scalable Architecture',
  '24/7 Support',
];

function Features() {
  return (
    <section className="features">
      <h2>Why Choose Us</h2>
      <ul>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </section>
  );
}

export default Features;
