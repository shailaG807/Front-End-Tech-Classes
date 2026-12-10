
import React from "react";

function Certifications() {

  const certificates = [
    "Full Stack Web Development",
    "Python Programming",
    "React JS Development",
    "SQL and Database Fundamentals"
  ];

  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>

      <div className="certificate-container">

        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <span>🏆</span>
            <h3>{certificate}</h3>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Certifications;
