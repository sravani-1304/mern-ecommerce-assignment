import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../pages/styles.css";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <h2 className="logo">Naksh Jewels</h2>

      <div className="nav-links">
        <Link to="/">Products</Link>

        <Link to="/cart" className="cart-link">
          Cart
          <span className="cart-badge">{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
