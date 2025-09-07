import React from 'react'
import { kitchenData } from "../data/kitchen";
import { Link } from 'react-router-dom';

const Electronics = () => {

    const firstFiveImages = kitchenData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Electronics</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/electronics">
                <div className="imgBox">
                  <img src={item.image} alt="Electronics" className="proImg" />
                  <div className="pro-name">{item.brand}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Electronics