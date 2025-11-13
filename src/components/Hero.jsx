import React from 'react';
import './Hero.css';
import heroImage from './images/hero1.png';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Empowering Businesses with AI-Driven Insights</h1>
        <p>Transform your data into actionable intelligence seamlessly and efficiently.</p>
        <button className="hero-btn">Get Started</button>
      </div>
      <div className="hero-image">
        <img src={heroImage} alt="Tech Illustration" />
      </div>
    </section>
  );
}

export default Hero;
