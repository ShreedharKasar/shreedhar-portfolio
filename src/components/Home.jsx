import React from "react";
import { Download, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Home.css";

const Home = () => {
  return (
    <section className="home-section" id="home" >
      <div className="home-container">

        {/* Left Side - Introduction */}
        <div className="home-content">

          <p className="welcome-text" data-aos="fade-right">
            Hello, Welcome to my Portfolio
          </p>

            <h1>
            <span className="intro-text" >Hi, I am </span>
            <span>Shreedhar Kasar</span>
            </h1>

          <h2>Java Full Stack Developer</h2>

          <p className="home-description">
            I build responsive, secure and user-friendly web applications
            using Java, Spring Boot, React and MySQL. I enjoy solving
            real-world problems through software development.
          </p>

          {/* Buttons */}
          <div className="home-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects <ArrowRight size={18} />
            </a>

            <a
              href="/Shreedhar_Kasar_Resume.pdf"
              download="Shreedhar_Kasar_Resume.pdf"
              className="resume-btn"
            >
              Download Resume <Download size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="home-social">
            <a
              href="https://github.com/ShreedharKasar"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/shreedhar-kasar"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>

        </div>

        {/* Right Side - Profile */}
        <div className="home-image" data-aos="fade-left">
          <div className="profile-circle">
            <img
              src="/images/profile.png"
              alt="Shreedhar Kasar"
              className="profile-image"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;    