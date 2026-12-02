
import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">C</span>
        <span>CAR<span className="gold">CARE</span>
          <small>THE ART OF AUTOMOTIVE CARE</small>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <Link to="/contact" className="nav-button">
        BOOK AN APPOINTMENT ↗
      </Link>
    </header>
  );
}

export default Header;
