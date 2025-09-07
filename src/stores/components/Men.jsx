import React from 'react'
import { menData } from "../data/men";
import { Link } from 'react-router-dom';

const Men = () => {

    const firstFiveImages = menData.slice(0,5)

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Men Fashion</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/men">
                <div className="imgBox">
                  <img src={item.image} alt="Men" className="proImg" />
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

export default Men