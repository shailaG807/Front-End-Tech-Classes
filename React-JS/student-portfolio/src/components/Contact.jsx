
import React from "react";

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Get In Touch</h2>

      <p className="contact-intro">
        I am actively looking for entry-level
        Software Developer opportunities.
        Feel free to connect with me.
      </p>

      <div className="contact-container">

        <div className="contact-card">
          <h3>Email</h3>
          <p>rahul@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>Phone</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="contact-card">
          <h3>Location</h3>
          <p>Bengaluru, Karnataka</p>
        </div>

        <div className="contact-card">
          <h3>GitHub</h3>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            Visit GitHub
          </a>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            Visit LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
