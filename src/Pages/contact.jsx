import React from "react";

function Contact() {
  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <p>Get in touch with us for car services.</p>

      <form>

        <input
          type="text"
          placeholder="Enter Your Name"
          required
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          required
        />

        <input
          type="tel"
          placeholder="Enter Your Phone Number"
          required
        />

        <select required defaultValue="">
          <option value="" disabled>Select Service</option>
          <option>Car Washing</option>
          <option>Ceramic Coating</option>
          <option>Car Polishing</option>
          <option>Interior Cleaning</option>
        </select>

        <textarea
          placeholder="Enter Your Message"
          rows="5"
        ></textarea>

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default Contact;