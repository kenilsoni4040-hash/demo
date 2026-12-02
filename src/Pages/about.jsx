
import React from "react";

function About() {
  return (
    <div>
      <section className="page-banner">
        <h1>ABOUT CARCARE</h1>
        <p>Your car deserves the best care.</p>
      </section>

      <section className="about section">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80"
            alt="Professional car detailing"
          />
        </div>

        <div className="about-content">
          <p className="small-heading">WHO WE ARE</p>
          <h2>PASSION FOR PERFECT CAR CARE</h2>

          <p>
            Welcome to CarCare, your destination for
            professional car washing, detailing and
            ceramic coating services.
          </p>

          <p>
            We believe every car deserves attention,
            protection and a beautiful finish. We focus
            on quality products, professional service
            and customer satisfaction.
          </p>

          <h3>Why Choose Us?</h3>

          <ul>
            <li>Professional car care services</li>
            <li>Quality products and equipment</li>
            <li>Affordable service packages</li>
            <li>Attention to every detail</li>
            <li>Customer satisfaction</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default About;
