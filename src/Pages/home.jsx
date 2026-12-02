
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">PREMIUM CAR CARE SERVICES</p>

          <h1>
            GIVE YOUR CAR
            <br />
            THE <span>PERFECT SHINE.</span>
          </h1>

          <p className="hero-text">
            Professional car washing, detailing and ceramic
            coating services to keep your car looking brand new.
          </p>

          <Link to="/contact" className="main-btn">
            Book Your Service ↗
          </Link>
        </div>
      </section>

      <section className="welcome section">
        <p className="small-heading">WELCOME TO CARCARE</p>
        <h2>WE TAKE CARE OF YOUR CAR</h2>
        <p>
          We provide professional car care services with
          quality products and expert attention to detail.
          Our goal is to make every vehicle shine.
        </p>
      </section>

      <section className="services section">
        <p className="small-heading">WHAT WE OFFER</p>
        <h2>OUR SERVICES</h2>

        <div className="service-container">

          <div className="service-card">
            <div className="service-icon">🚘</div>
            <h3>Car Washing</h3>
            <p>Complete exterior car washing and cleaning.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">✨</div>
            <h3>Ceramic Coating</h3>
            <p>Protect your car paint and achieve a glossy finish.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">💎</div>
            <h3>Car Detailing</h3>
            <p>Professional interior and exterior detailing.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🛡️</div>
            <h3>Paint Protection</h3>
            <p>Protect your car from everyday paint damage.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🧽</div>
            <h3>Interior Cleaning</h3>
            <p>Deep cleaning for seats, carpets and dashboards.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🌟</div>
            <h3>Car Polishing</h3>
            <p>Restore shine and improve your car's appearance.</p>
          </div>

        </div>
      </section>

      <section className="coating-section">
        <div>
          <p className="small-heading">PREMIUM PROTECTION</p>
          <h2>MAKE YOUR CAR<br />SHINE LIKE NEW.</h2>
          <p>
            Give your vehicle a premium look with our
            professional ceramic coating services.
          </p>
          <Link to="/contact" className="main-btn">
            Enquire Now ↗
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <h2>READY TO GIVE YOUR CAR A NEW LOOK?</h2>
        <Link to="/contact" className="main-btn">
          Contact Us ↗
        </Link>
      </section>
    </div>
  );
}

export default Home;
