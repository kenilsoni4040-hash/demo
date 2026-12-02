
import React from "react";

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your enquiry has been received.");
    e.target.reset();
  }

  return (
    <div>
      <section className="page-banner">
        <h1>CONTACT US</h1>
        <p>We are ready to take care of your car.</p>
      </section>

      <section className="contact section">

        <div className="contact-info">
          <p className="small-heading">GET IN TOUCH</p>
          <h2>LET'S TALK ABOUT YOUR CAR</h2>

          <p>
            Contact us today to book your car service
            or ask about our ceramic coating packages.
          </p>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-box">
            <h3>✉ Email</h3>
            <p>carcare@example.com</p>
          </div>

          <div className="info-box">
            <h3>📍 Location</h3>
            <p>Your City, India</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>BOOK YOUR SERVICE</h2>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Your Phone Number"
            required
          />

          <select required defaultValue="">
            <option value="" disabled>Select Your Service</option>
            <option>Car Washing</option>
            <option>Ceramic Coating</option>
            <option>Car Detailing</option>
            <option>Paint Protection</option>
            <option>Interior Cleaning</option>
            <option>Car Polishing</option>
          </select>

          <textarea
            rows="5"
            placeholder="Your Message"
          />

          <button type="submit" className="main-btn">
            Submit Enquiry ↗
          </button>
        </form>

      </section>
    </div>
  );
}

export default Contact;
