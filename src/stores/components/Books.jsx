import React from 'react'
import { booksData } from "../data/books";
import { Link } from 'react-router-dom';

const Books = () => {

    const firstFiveImages = booksData.slice(0, 5);

  return (
    <>
      <section className="itemSection">
        <div className="proTitle">
          <h2>Books</h2>
        </div>
        <div className="proSection">
          {firstFiveImages.map((item) => {
            return (
              <Link to="/books">
                <div className="imgBox">
                  <img src={item.image} alt="Book" className="proImg" />
                  <div className="pro-name">{item.title}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Books