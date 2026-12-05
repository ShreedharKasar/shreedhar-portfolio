import React from "react";
import './Skills.css'

import {
  Code2,
  Database,
  Server,
  GitBranch,
  Globe,
  Braces
} from "lucide-react";



const Skills = () => {
  const skills = [
    {
      name: "Java",
      icon: <Braces size={32} />,
      description: "Core Java, OOP, Collections, Exception Handling"
    },
    {
      name: "Spring Boot",
      icon: <Server size={32} />,
      description: "REST APIs, Spring Security, JPA, Hibernate"
    },
    {
      name: "React.js",
      icon: <Code2 size={32} />,
      description: "Components, Hooks, React Router, Axios"
    },
    {
      name: "JavaScript",
      icon: <Code2 size={32} />,
      description: "ES6+, DOM, Events, Async JavaScript"
    },
    {
      name: "MySQL",
      icon: <Database size={32} />,
      description: "SQL, Joins, Subqueries, Transactions"
    },
    {
      name: "HTML & CSS",
      icon: <Globe size={32} />,
      description: "Responsive layouts, Flexbox, Grid"
    },
    {
      name: "Git & GitHub",
      icon: <GitBranch size={32} />,
      description: "Version control and repository management"
    },
    {
      name: "REST API",
      icon: <Server size={32} />,
      description: "API development, Postman and JSON"
    }
  ];

  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        <p className="section-subtitle">MY SKILLS</p>

        <h2>
          Technologies I <span>Work With</span>
        </h2>

        <p className="skills-intro">
          I have hands-on experience developing full-stack applications
          using modern frontend, backend and database technologies.
        </p>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}  data-aos="zoom-in">

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

              <p>{skill.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;