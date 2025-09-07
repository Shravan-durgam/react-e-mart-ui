import React from 'react'
import { furnitureData } from "../data/furniture";
import { Link } from 'react-router-dom';

const Furniture = () => {

    const firstFiveImages = furnitureData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Furniture</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/furniture">
                <div className="imgBox">
                  <img src={item.image} alt="Furniture" className="proImg" />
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

export default Furniture