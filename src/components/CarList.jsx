import React from "react";
import "./CarList.css";
import CarCard from "./CarCard";

export default function CarList({ cars }) {
  return (
    <>
    <div>

      <h2 className="car-list__title">Available Cars</h2>      
    </div>
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
    </>
  );
}
