import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container" data-aos="fade-up">

        <div className="about-content">
          <p className="section-subtitle">ABOUT ME</p>

          <h2>
            Passionate <span>Java Full Stack Developer</span>
          </h2>

          <p>
            I am an enthusiastic Software Developer with a strong interest
            in building scalable and user-friendly web applications. I have
            hands-on experience with Java, Spring Boot, React.js, MySQL,
            JavaScript, HTML and CSS.
          </p>

          <p>
            I enjoy solving programming problems, learning new technologies
            and developing real-world applications. I am currently looking
            for an opportunity where I can apply my skills and grow as a
            software developer.
          </p>

          <div className="about-info">

            <div>
              <strong>Name:</strong>
              <span>Shreedhar Kasar</span>
            </div>

            <div>
              <strong>Role:</strong>
              <span>Java Full Stack Developer</span>
            </div>

            <div>
              <strong>Education:</strong>
              <span>B.E. Computer Science</span>
            </div>

            <div>
              <strong>Location:</strong>
              <span>Karnataka, India</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;