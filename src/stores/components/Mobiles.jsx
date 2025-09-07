import React from 'react'
import { mobileData } from '../data/mobiles'
import { Link } from 'react-router-dom'


const Mobiles = () => {

    const firstFiveImages = mobileData.slice(0,5)

  return (
    <>
      <section className="itemSection mobSection">
        <div className="proTitle">
          <h2>Mobiles</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/mobiles">
                <div className="imgBox">
                  <img src={item.image} alt="Mobile" className="proImg" />
                  <div className='pro-name'>{item.company}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Mobiles