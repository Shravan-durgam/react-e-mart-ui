import React from 'react'
import { furnitureData } from '../stores/data/furniture'
import { useParams } from "react-router-dom";
import Navbar from "../stores/components/Navbar";

import { useCart } from "../stores/context/CartContext";

const FurnitureSingle = () => {

    const { id } = useParams();

    const { addToCart, cartItems } = useCart();

    const product = furnitureData.find((item) => item.id === id);

  return (
    <>
      <Navbar />
      <div className="ind-page">
        <div className="ind-img">
          <img src={product.image} alt="" />
        </div>

        <div className="ind-details">
          <div className="ind-company">
            <h2>{product.brand}</h2>
          </div>
          <div className="ind-model">
            <h3>{product.model}</h3>
          </div>
          <div className="ind-price">
            <h2>{product.price}</h2>
          </div>
          <div className="ind-des">
            <p>{product.description}</p>
          </div>
          <div className="cart-btn">
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </>
  );     
}

export default FurnitureSingle