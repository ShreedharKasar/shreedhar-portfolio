import React from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "./Projects.css";

const Projects = () => {

  const projects = [
    {
      title: "Keystone - Field Service Management",
      category: "Full Stack Development",
      description:
        "A field service management platform that helps organizations manage work orders, assign technicians, track service requests and monitor service-level agreements.",
      technologies: ["Java", "Spring Boot", "React", "MySQL", "JWT"],
      github: "https://github.com/ShreedharKasar/Keystone-Field-Service-Management"
    },
    {
      title: "Prep-pilot-AI",
      category: "Full Stack Development",
      description:
        "Prep-Pilot AI is an AI-powered Job Readiness and Interview Preparation Platform designed to help students and freshers prepare for technical interviews and improve their employability",
      technologies: ["Java", "Spring Boot", "React", "MySQL", "JWT","google-gemini"],
      github: "https://github.com/ShreedharKasar/Prep-pilot-AI"
    },
    {
      title: "Student Enrollment System",
      category: "Frontend Development",
      description:
        "A web application for managing student enrollment details, student records and academic information with a user-friendly interface.",
      technologies: ["React.js", "JavaScript", "CSS", "JSON Server"],
      github: "https://github.com/ShreedharKasar/Student_Management_System"
    },
    {
      title: "E-Commerce Website",
      category: "Frontend Development",
      description:
        "An e-commerce application featuring product listings, shopping cart functionality, user authentication and product navigation.",
      technologies: ["React.js", "JavaScript", "Axios", "CSS"],
      github: "https://github.com/ShreedharKasar/E-Commerce-Website"
    },
    {
      title: "Bank Management System",
      category: "Backend Development",
      description:
        "A banking application developed to manage customer accounts and banking operations using Java and database connectivity.",
      technologies: ["Java", "JDBC", "MySQL", "Servlets"],
      github: "#"
    },
    {
      title: "Wildlife Tourism Management System",
      category: "Academic Project",
      description:
        "A wildlife tourism management application designed to manage tourism-related information and wildlife tourism activities.",
      technologies: ["Java", "JDBC", "MySQL", "Servlets", "JSP"],
      github: "https://github.com/ShreedharKasar/Wildlife_Tourism_Management_System"
    }
  ];

  return (
    <section id="projects" className="projects-section">

      <div className="projects-container">

        <p className="section-subtitle">MY PROJECTS</p>

        <h2>
          Projects I've <span>Worked On</span>
        </h2>

        <p className="projects-intro">
          Here are some of the projects I have developed using
          different frontend and backend technologies.
        </p>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}  data-aos="fade-up">

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-stack">

                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <div className="project-links">

                {project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>
                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;