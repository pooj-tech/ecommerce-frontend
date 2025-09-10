import React from 'react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card h-100">
      <img
        src={product.image || 'https://via.placeholder.com/200'}
        className="card-img-top"
        alt={product.name}
        style={{ objectFit: 'cover', height: '200px' }}
        onError={(e) => {
          e.target.onerror = null; // Prevent infinite loop
          e.target.src = 'https://via.placeholder.com/200';
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">${product.price}</p>
        <button
          className="btn btn-primary mt-auto"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

