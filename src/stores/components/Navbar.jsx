import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faSearch,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

import { useCart } from "../context/CartContext";

const Navbar = () => {

  const {cartItems} = useCart()

  return (
    <div>
      {/* Main Navbar */}
      <div className="navSection">
        {/* Logo */}

        <Link to="/">
          <div className="title">
            <h2>E-Mart</h2>
          </div>
        </Link>

        {/* Search */}
        <div className="search">
          <div className="input-group">
            <input type="text" placeholder="Search for products" />
            <button className="search-btn">
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </div>
        </div>

        {/* User + Cart */}
        <div className="user">
          <div className="user-details">
            <FontAwesomeIcon icon={faUser} size="2x" /> Sign In / Sign Up
          </div>

          <Link to="/cart">
            <div className="cart">
              <FontAwesomeIcon icon={faShoppingCart} size="2x" />
              <span className="badge">{cartItems.length}</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Sub Menu */}
      <div className="subMenu">
        <ul>
          <Link to="/mobiles">
            <li>Mobiles</li>
          </Link>
          <Link to="/computers">
            <li>Computers</li>
          </Link>
          <Link to="/watches">
            <li>Watches</li>
          </Link>
          <Link to="/men">
            <li>Men Wear</li>
          </Link>
          <Link to="/women">
            <li>Women Wear</li>
          </Link>
          <Link to="/furniture">
            <li>Furniture</li>
          </Link>
          <Link to="/ac">
            <li>Air Condition</li>
          </Link>
          <Link to="/electronics">
            <li>Electronics</li>
          </Link>
          <Link to="/fridges">
            <li>Fridges</li>
          </Link>
          <Link to="/books">
            <li>Books</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
