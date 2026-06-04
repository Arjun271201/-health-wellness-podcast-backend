import React from "react";
import "./Navbar.css";

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-logo">
      <span className="logo-icon">❤️</span>
      <div className="logo-text-wrap">
        <span className="logo-main">VITA<span className="logo-accent">WELL</span></span>
        <span className="logo-sub">PODCAST</span>
      </div>
    </div>
    <div className="navbar-right">
      <span className="admin-label">👤 Administrator</span>
      <button className="logout-btn">🔒 Logout</button>
    </div>
  </nav>
);

export default Navbar;
