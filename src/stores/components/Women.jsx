import React from 'react'
import { womanData } from "../data/woman";
import { Link } from 'react-router-dom';

const Women = () => {

    const firstFiveImages = womanData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Women Fashion</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/women">
                <div className="imgBox">
                  <img src={item.image} alt="Woman" className="proImg" />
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

export default Women