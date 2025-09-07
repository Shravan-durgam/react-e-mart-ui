import React from 'react'
import { booksData } from '../stores/data/books'
import { useParams } from "react-router-dom";
import Navbar from "../stores/components/Navbar";

import { useCart } from "../stores/context/CartContext";

const BooksSingle = () => {

    const { id } = useParams();

    const { addToCart, cartItems } = useCart();

    const product = booksData.find((item) => item.id === id);

    

  return (
    <>
      <Navbar />
      <div className="ind-page">
        <div className="ind-img">
          <img src={product.image} alt="books" />
        </div>

        <div className="ind-details">
          <div className="ind-company">
            <h2>{product.title}</h2>
          </div>
          <div className="ind-model">
            <h3>{product.author}</h3>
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

export default BooksSingle