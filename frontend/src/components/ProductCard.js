import React from "react";
import "../pages/styles.css";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card-img" />

      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">₹ {product.price}</p>

        <button
          className="btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
