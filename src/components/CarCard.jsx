import React from "react";
// import "../style/style.css"
import "./CarCard.css";

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-img-box">
        <img src={car.image} alt={car.title} />
      </div>
      <div className="car-details">
        <div className="car-head">
          <span className="tag-recommended">RECOMMENDED</span>
          <button className="fav-btn" aria-label="Add to favorites">
            ♥
          </button>
        </div>
        <h3>{car.title}</h3>
        <div className="car-meta-row">
          <span>{car.fuelType}</span> | <span>{car.transmission}</span> |{" "}
          <span>{car.kms} km</span> | <span>{car.owner}</span> |{" "}
          <span>{car.regNo}</span> | <span>{car.location}</span>
        </div>
        <div className="specs">
          <span>
            Exterior <b>{car.extRating}</b> ★
          </span>
          <span>
            Engine <b>{car.engRating}</b> ★
          </span>
        </div>
        <div className="timer-row">⏱ {car.remainingTime}</div>
        <div className="bid-info">
          <div>
            <span>Fair value: ₹{car.fairValue}</span>
            <span className="current-bid">
              Current bid ₹{car.currentBid}
            </span>
          </div>
          <div className="bid-btn-row">
            <button className="auto-bid">Auto bid</button>
            <button className="bid-btn">
              Bid <br />
              <small>Step up ₹5,000</small>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
