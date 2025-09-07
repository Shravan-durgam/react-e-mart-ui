import React from "react";
import { useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";

const UserCart = () => {
  const { cartItems, addToCart, removeFromCart } = useCart();

  return (
    <>
      <Navbar />
      <div className="cart-page">
        <h2 className="cart-title">My Cart</h2>

        {cartItems.length > 0 ? (
          <div className="cart-container">
            {cartItems.map((item, index) => (
              <div className="cart-section" key={item.cartId}>
                <div className="cart-img">
                  <img src={item.image} alt={item.product} />
                </div>
                <div className="cart-details">
                  <h3 className="cart-product">{item.product}</h3>
                  <p className="cart-model">{item.model}</p>
                  <h2 className="cart-price">{item.price}</h2>
                  <div className="cart-actions">
                    <button onClick={() => addToCart(item)}>Add</button>
                    <button onClick={() => removeFromCart(item)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-cart">Your cart is empty</p>
        )}
      </div>
    </>
  );
};

export default UserCart;
