import React from 'react'
import { fridgeData } from "../data/fridge";
import { Link } from 'react-router-dom';

const Fridges = () => {

    const firstFiveImages = fridgeData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Fridges</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/fridges">
                <div className="imgBox">
                  <img src={item.image} alt="Fridge" className="proImg" />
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

export default Fridges