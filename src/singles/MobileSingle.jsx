import React from 'react'
import { mobileData } from '../stores/data/mobiles'
import { useParams } from 'react-router-dom'
import Navbar from '../stores/components/Navbar'

import { useCart } from '../stores/context/CartContext'

const MobileSingle = () => {

    const {id} = useParams()

    const {addToCart, cartItems} = useCart()

    const product = mobileData.find((item)=>item.id === id)

    console.log(id)
  return (
    <>
      <Navbar />
      <div className="ind-page">
        <div className="ind-img">
          <img src={product.image} alt="" />
        </div>

        <div className="ind-details">
            <div className="ind-company">
                <h2>{product.company}</h2>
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
            <button onClick={()=>addToCart(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default MobileSingle