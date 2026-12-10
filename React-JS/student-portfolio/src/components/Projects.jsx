
import React from "react";

function Projects() {

  const projects = [
    {
      title: "Student Management System",
      description:
        "A web application to manage student records, registration and academic details.",
      technologies: "HTML, CSS, JavaScript, React JS",
      github: "https://github.com/"
    },
    {
      title: "Online Shopping Website",
      description:
        "A responsive shopping website with product listings and shopping cart features.",
      technologies: "HTML, CSS, JavaScript",
      github: "https://github.com/"
    },
    {
      title: "Employee Management System",
      description:
        "An application to manage employee information, departments and employee records.",
      technologies: "React JS, Python, Django, SQL",
      github: "https://github.com/"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <p className="project-tech">
              <strong>Technologies:</strong>
              {project.technologies}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
