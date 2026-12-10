
import React from "react";

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>

      <div className="about-content">
        <div>
          <h3>Passionate Software Developer</h3>

          <p>
            I am a recent Computer Science Engineering
            graduate with a strong interest in software
            development and technology.
          </p>

          <p>
            I have knowledge of HTML, CSS, JavaScript,
            React JS, Python, Django and SQL.
            I enjoy developing responsive web applications
            and solving programming problems.
          </p>

          <p>
            I am looking for an opportunity as a
            Software Developer where I can apply my
            technical knowledge, learn from experienced
            professionals and contribute to real-world
            projects.
          </p>
        </div>

        <div className="about-details">
          <p><strong>Name:</strong> Rahul Sharma</p>
          <p><strong>Qualification:</strong> BE - CSE</p>
          <p><strong>Location:</strong> Bengaluru, India</p>
          <p><strong>Experience:</strong> Fresher</p>
          <p><strong>Availability:</strong> Open to Work</p>
          <p><strong>Email:</strong> rahul@gmail.com</p>
        </div>
      </div>
    </section>
  );
}

export default About;
