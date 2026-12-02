
import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Ceramic Coating",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=85",
    text: "Advanced paint protection with a deep glossy finish."
  },
  {
    title: "Premium Detailing",
    image: "https://images.unsplash.com/photo-1613214150384-9f3a9b6b7c15?auto=format&fit=crop&w=800&q=85",
    text: "Professional interior and exterior car detailing."
  },
  {
    title: "Paint Correction",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=85",
    text: "Restore the beauty and shine of your vehicle."
  },
  {
    title: "Interior Cleaning",
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=85",
    text: "Careful cleaning for a fresh and comfortable interior."
  }
];

const cars = [
  {
    name: "Classic Porsche",
    type: "TIMELESS DESIGN",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Luxury Mercedes",
    type: "ELEGANCE & COMFORT",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Sport Collection",
    type: "POWER & PERFORMANCE",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Premium BMW",
    type: "MODERN LUXURY",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Red Sports Car",
    type: "PURE PASSION",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Luxury Audi",
    type: "REFINED PERFORMANCE",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=85"
  }
];

function Home() {
  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-overlay">
          <p className="hero-label">
            EST. FOR PEOPLE WHO LOVE CARS
          </p>

          <h1>
            THE ART OF<br />
            <span>PERFECT CAR CARE.</span>
          </h1>

          <p className="hero-description">
            Experience premium automotive detailing,
            ceramic coating and paint protection.
            Every detail matters.
          </p>

          <Link to="/contact" className="main-btn">
            DISCOVER OUR SERVICES ↗
          </Link>
        </div>

        <div className="hero-bottom">
          <span>CRAFTED WITH PASSION</span>
          <span>01 — PREMIUM AUTOMOTIVE CARE</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="intro-section">
        <p className="section-label">WELCOME TO CARCARE</p>

        <h2>
          MORE THAN A SERVICE.<br />
          <span>A PASSION FOR PERFECTION.</span>
        </h2>

        <p className="intro-description">
          Your automobile deserves exceptional care.
          We combine professional techniques, premium
          products and attention to detail to bring out
          the very best in every vehicle.
        </p>
      </section>

      {/* SERVICES */}

      <section className="services-section">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR EXPERTISE</p>
            <h2>THE SERVICES WE OFFER</h2>
          </div>

          <Link to="/contact">VIEW ALL SERVICES ↗</Link>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={service.title}>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>

              <div className="service-details">
                <span>0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to="/contact">ENQUIRE NOW ↗</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAR GALLERY */}

      <section className="gallery-section">
        <div className="gallery-heading">
          <p className="section-label">AUTOMOTIVE BEAUTY</p>
          <h2>THE ART OF THE AUTOMOBILE</h2>
          <p>
            A collection of beautiful machines,
            timeless designs and exceptional finishes.
          </p>
        </div>

        <div className="car-gallery">
          {cars.map((car, index) => (
            <div className="gallery-card" key={car.name}>
              <img src={car.image} alt={car.name} />

              <div className="gallery-caption">
                <span>0{index + 1} / {car.type}</span>
                <h3>{car.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERAMIC COATING */}

      <section className="coating-section">
        <div className="coating-image"></div>

        <div className="coating-content">
          <p className="section-label">THE ULTIMATE FINISH</p>

          <h2>
            A FINISH THAT<br />
            <span>LASTS BEYOND TIME.</span>
          </h2>

          <p>
            Give your vehicle the protection it deserves
            with professional ceramic coating. Enjoy a
            beautiful gloss and easier maintenance.
          </p>

          <Link to="/contact" className="main-btn">
            EXPLORE CERAMIC COATING ↗
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="final-cta">
        <p className="section-label">YOUR CAR. OUR PASSION.</p>

        <h2>
          LET YOUR CAR<br />
          <span>MAKE A STATEMENT.</span>
        </h2>

        <Link to="/contact" className="main-btn">
          BOOK YOUR APPOINTMENT ↗
        </Link>
      </section>

    </div>
  );
}

export default Home;
