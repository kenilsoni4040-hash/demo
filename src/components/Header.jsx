
import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        CAR<span>CARE</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <Link to="/contact" className="nav-button">
        Book Service ↗
      </Link>
    </header>
  );
}

export default Header;
