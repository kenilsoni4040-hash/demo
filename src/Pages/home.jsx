import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <section className="hero">
        <h1>Welcome to CarCare</h1>

        <p>
          Professional Car Services and Ceramic Coating
        </p>

        <Link to="/contact">
          <button>Book Now</button>
        </Link>
      </section>

      <section className="services">
        <h2>Our Services</h2>

        <div className="service-container">

          <div className="service-card">
            <h3>Car Washing</h3>
            <p>Complete car washing and cleaning services.</p>
          </div>

          <div className="service-card">
            <h3>Ceramic Coating</h3>
            <p>Protect your car with premium ceramic coating.</p>
          </div>

          <div className="service-card">
            <h3>Car Polishing</h3>
            <p>Make your car shiny with professional polishing.</p>
          </div>

          <div className="service-card">
            <h3>Interior Cleaning</h3>
            <p>Complete interior cleaning for your car.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;