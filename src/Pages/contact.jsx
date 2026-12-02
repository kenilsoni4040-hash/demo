
import React from "react";

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();

    alert("Thank you! Your enquiry has been submitted.");

    e.target.reset();
  }

  return (
    <div>
      <section className="inner-hero">
        <p className="section-label">GET IN TOUCH</p>
        <h1>LET'S TALK<br /><span>ABOUT YOUR CAR.</span></h1>
        <p>Exceptional car care begins with a conversation.</p>
      </section>

      <section className="contact-section">

        <div className="contact-details">
          <p className="section-label">CONTACT INFORMATION</p>
          <h2>WE WOULD LOVE TO HEAR FROM YOU.</h2>

          <p>
            Have questions about ceramic coating,
            detailing or our other services? Contact us.
          </p>

          <div className="contact-item">
            <span>PHONE</span>
            <h3>+91 98765 43210</h3>
          </div>

          <div className="contact-item">
            <span>EMAIL</span>
            <h3>carcare@example.com</h3>
          </div>

          <div className="contact-item">
            <span>LOCATION</span>
            <h3>Your City, India</h3>
          </div>
        </div>

        <form className="classic-form" onSubmit={handleSubmit}>
          <p className="section-label">SEND AN ENQUIRY</p>
          <h2>BOOK YOUR SERVICE</h2>

          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
          />

          <select required defaultValue="">
            <option value="" disabled>Select Your Service</option>
            <option>Ceramic Coating</option>
            <option>Car Detailing</option>
            <option>Car Washing</option>
            <option>Paint Correction</option>
            <option>Interior Cleaning</option>
            <option>Paint Protection</option>
          </select>

          <textarea
            rows="5"
            placeholder="Tell us about your vehicle..."
          />

          <button type="submit" className="main-btn">
            SEND ENQUIRY ↗
          </button>
        </form>

      </section>
    </div>
  );
}

export default Contact;
