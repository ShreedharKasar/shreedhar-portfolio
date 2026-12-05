import React from "react";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Layers,
  Smartphone
} from "lucide-react";

import "./Services.css";

const Services = () => {

  const services = [
    {
      icon: <Monitor size={35} />,
      title: "Web Development",
      description:
        "Building responsive and user-friendly websites using modern web technologies."
    },
    {
      icon: <Code2 size={35} />,
      title: "Frontend Development",
      description:
        "Creating interactive and attractive user interfaces using React.js, HTML, CSS and JavaScript."
    },
    {
      icon: <Server size={35} />,
      title: "Backend Development",
      description:
        "Developing secure and scalable backend applications using Java and Spring Boot."
    },
    {
      icon: <Database size={35} />,
      title: "Database Management",
      description:
        "Designing, managing and maintaining relational databases using MySQL."
    },
    {
      icon: <Layers size={35} />,
      title: "Full Stack Development",
      description:
        "Developing complete web applications by integrating frontend, backend and databases."
    },
    {
      icon: <Smartphone size={35} />,
      title: "Responsive Design",
      description:
        "Creating mobile-friendly websites that work smoothly across different screen sizes."
    }
  ];

  return (
    <section id="services" className="services-section">

      <div className="services-container">

        <p className="section-subtitle">MY SERVICES</p>

        <h2>
          What I <span>Can Do</span>
        </h2>

        <p className="services-intro">
          I develop modern web applications using frontend,
          backend and database technologies.
        </p>

        <div className="services-grid">

          {services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Services;