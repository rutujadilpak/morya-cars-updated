import React, { useState } from "react";
// import "../style/style.css"

import "./AuctionTabs.css";

export default function AuctionTabs() {
  const [active, setActive] = useState("Auctions");

  return (
    <div className="tabs">
      <button
        className={active === "Auctions" ? "active" : ""}
        onClick={() => setActive("Auctions")}
      >
        Auctions <span className="tab-count">23</span>
      </button>
      <button
        className={active === "OCB" ? "active" : ""}
        onClick={() => setActive("OCB")}
      >
        OCB <span className="tab-count">31</span>
      </button>
    </div>
  );
}
