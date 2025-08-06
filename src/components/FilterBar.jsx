import React from "react";
import "./FilterBar.css";

export default function FilterBar() {
  return (
    <div className="filter-bar">
      <input placeholder="Search cars" className="filter-bar__search" />
      <button className="filter-bar__chip">2+ Filters</button>
      <button className="filter-bar__chip">Sort</button>
      <button className="filter-bar__chip">Spinny Prime</button>
      <button className="filter-bar__chip">No Transit Cost</button>
    </div>
  );
}
