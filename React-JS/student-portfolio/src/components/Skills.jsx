
import React from "react";

function Skills() {

  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React JS"]
    },
    {
      title: "Backend Development",
      skills: ["Python", "Django"]
    },
    {
      title: "Database & Tools",
      skills: ["SQL", "MySQL", "Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-container">

        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>

            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill, i) => (
                <span className="skill-tag" key={i}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;
