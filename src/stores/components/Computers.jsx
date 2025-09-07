import React from 'react'
import { computerData } from '../data/computers'
import { Link } from 'react-router-dom'

const Computers = () => {

    const firstFiveImages = computerData.slice(0,5)

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Computers</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/computers">
                <div className="imgBox">
                  <img src={item.image} alt="Computers" className="proImg" />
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

export default Computers