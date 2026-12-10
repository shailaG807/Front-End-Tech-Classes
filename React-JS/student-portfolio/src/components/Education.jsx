
import React from "react";

function Education() {

  const education = [
    {
      qualification: "Bachelor of Engineering",
      stream: "Computer Science Engineering",
      institution: "ABC Engineering College",
      year: "2022 - 2026",
      score: "CGPA: 8.2"
    },
    {
      qualification: "12th / PUC",
      stream: "Science - PCMB",
      institution: "ABC PU College",
      year: "2020 - 2022",
      score: "Percentage: 85%"
    },
    {
      qualification: "10th / SSLC",
      stream: "Secondary Education",
      institution: "ABC High School",
      year: "2019 - 2020",
      score: "Percentage: 90%"
    }
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">My Education</h2>

      <div className="education-container">

        {education.map((item, index) => (
          <div className="education-card" key={index}>
            <h3>{item.qualification}</h3>
            <h4>{item.stream}</h4>

            <p>{item.institution}</p>
            <p>{item.year}</p>

            <strong>{item.score}</strong>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Education;
