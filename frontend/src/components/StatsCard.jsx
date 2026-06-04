import React from "react";
import "./StatsCard.css";

const StatsCard = ({ total }) => (
  <div className="stats-card">
    <p className="stats-label">Total Podcasts</p>
    <span className="stats-number">{total}</span>
  </div>
);

export default StatsCard;
