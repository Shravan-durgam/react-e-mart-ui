import React from 'react'
import { watchData } from "../data/watch";
import { Link } from 'react-router-dom';

const Watches = () => {

    const firstFiveImages = watchData.slice(0, 5);

  return (
    <>
      <section className="itemSection mobSection">
        <div className="proTitle">
          <h2>Watches</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/watches">
                <div className="imgBox">
                  <img src={item.image} alt="Watches" className="proImg" />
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

export default Watches