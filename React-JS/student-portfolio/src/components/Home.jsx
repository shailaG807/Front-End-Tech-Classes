
import React from "react";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">

        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Rahul Sharma</span>
        </h1>

        <h2>Fresher Software Developer</h2>

        <p>
          I am a Computer Science Engineering graduate
          passionate about developing modern websites
          and software applications.
        </p>

        <p>
          I enjoy learning new technologies and building
          real-world projects using Frontend and Backend
          technologies.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn">View My Work</a>

          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

      </div>

      <div className="home-image">
        <img src="/profile.png" alt="Rahul Sharma" />
      </div>
    </section>
  );
}

export default Home;
