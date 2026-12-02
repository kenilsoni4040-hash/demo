
import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <section className="inner-hero">
        <p className="section-label">OUR STORY</p>
        <h1>PASSION BEHIND<br /><span>EVERY DETAIL.</span></h1>
        <p>Dedicated to the art of exceptional automotive care.</p>
      </section>

      <section className="about-section">
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1613214150384-9f3a9b6b7c15?auto=format&fit=crop&w=1000&q=85"
            alt="Professional vehicle detailing"
          />
        </div>

        <div className="about-text">
          <p className="section-label">ABOUT CARCARE</p>
          <h2>WE BELIEVE EVERY CAR HAS A STORY.</h2>

          <p>
            At CarCare, we believe that a vehicle is more
            than just a way to travel. It represents style,
            personality and passion.
          </p>

          <p>
            We offer professional car washing, ceramic
            coating, paint correction and premium detailing
            services to help every vehicle look its best.
          </p>

          <p>
            Our focus is on quality workmanship, attention
            to detail and customer satisfaction.
          </p>

          <Link to="/contact" className="main-btn">
            CONTACT OUR TEAM ↗
          </Link>
        </div>
      </section>

      <section className="about-values">
        <div>
          <span>01</span>
          <h3>QUALITY</h3>
          <p>Premium products and careful workmanship.</p>
        </div>

        <div>
          <span>02</span>
          <h3>PASSION</h3>
          <p>A genuine love for automotive beauty.</p>
        </div>

        <div>
          <span>03</span>
          <h3>TRUST</h3>
          <p>Honest service and customer satisfaction.</p>
        </div>
      </section>
    </div>
  );
}

export default About;
