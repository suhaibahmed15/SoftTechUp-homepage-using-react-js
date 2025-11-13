import React from 'react';
import './HowItWorks.css';

const steps = [
  'Sign Up and Connect Your Data',
  'AI Processes and Analyzes',
  'Receive Actionable Insights',
  'Optimize and Grow Your Business',
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <div className="steps">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <h3>Step {index + 1}</h3>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
