import React from 'react'
import { acData } from "../data/ac";
import { Link } from 'react-router-dom';

const AC = () => {

    const firstFiveImages = acData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Air Condition</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/ac">
                <div className="imgBox">
                  <img
                    src={item.image}
                    alt="Air Condition"
                    className="proImg"
                  />
                  <div className="pro-name">{item.company}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default AC