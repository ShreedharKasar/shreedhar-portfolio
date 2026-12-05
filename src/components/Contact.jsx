import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:shreedharkasar7@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <h2>Contact <span>Me</span></h2>

        <p className="contact-description">
          Have a project in mind or want to discuss an opportunity?
          Feel free to contact me. I'd love to hear from you!
        </p>

        <div className="contact-content">

          {/* Contact Information */}

          <div className="contact-info">

            <h3>Let's Connect</h3>

            <p>
              I'm currently looking for opportunities as a Java Full Stack
              Developer. Let's connect and build something great together.
            </p>

            <div className="contact-detail">
              <Mail />
              <span>shreedharkasar7@gmail.com</span>
            </div>

            <div className="contact-detail">
              <MapPin />
              <span>Bengaluru, Karnataka</span>
            </div>

            <div className="contact-socials">

              <a href="https://github.com/shreedharkasar"
                 target="_blank"
                 rel="noreferrer">
                <FaGithub />
              </a>

              <a href="https://linkedin.com/in/shreedhar-kasar"
                 target="_blank"
                 rel="noreferrer">
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Contact Form */}

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message <Send size={18} />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;
