import React from 'react';
import './Products.css';

const products = [
  { title: 'AI Analytics', desc: 'Predict trends and optimize performance.', icon: '🤖' },
  { title: 'Cloud Integration', desc: 'Seamless, secure cloud solutions.', icon: '☁️' },
  { title: 'Automation', desc: 'Automate workflows and reduce manual tasks.', icon: '⚙️' },
];

function Products() {
  return (
    <section className="products">
      <h2>Our Solutions</h2>
      <div className="products-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="product-icon">{product.icon}</div>
            <h3>{product.title}</h3>
            <p>{product.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
