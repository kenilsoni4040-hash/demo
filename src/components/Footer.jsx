
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="classic-footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>CAR<span>CARE</span></h2>
          <p>THE ART OF AUTOMOTIVE CARE</p>
          <p>
            Bringing beauty, protection and
            perfection to every automobile.
          </p>
        </div>

        <div className="footer-links">
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>OUR SERVICES</h3>
          <p>Ceramic Coating</p>
          <p>Car Detailing</p>
          <p>Paint Protection</p>
          <p>Car Washing</p>
        </div>

        <div className="footer-links">
          <h3>CONTACT</h3>
          <p>+91 98765 43210</p>
          <p>carcare@example.com</p>
          <p>Your City, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 CARCARE. ALL RIGHTS RESERVED.</p>
        <p>CRAFTED WITH PASSION FOR AUTOMOBILES.</p>
      </div>

    </footer>
  );
}

export default Footer;
