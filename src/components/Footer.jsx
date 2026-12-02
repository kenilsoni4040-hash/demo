
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div>
          <h2>CAR<span>CARE</span></h2>
          <p>
            Professional car washing, detailing
            and ceramic coating services.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <p>Car Washing</p>
          <p>Ceramic Coating</p>
          <p>Car Detailing</p>
        </div>

      </div>

      <div className="copyright">
        © 2026 CarCare. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
