
import React, { useState } from "react";
import "./Contact.css";

const contactDetails = [
  {
    icon: "📍",
    title: "Our Location",
    detail: "123 Bakery Street, Foodie City – 560001",
  },
  {
    icon: "📞",
    title: "Phone Number",
    detail: "+91 98765 43210",
  },
  {
    icon: "✉️",
    title: "Email Address",
    detail: "hello@sweethavenbakery.com",
  },
  {
    icon: "◷",
    title: "Opening Hours",
    detail: "Mon – Sun : 8:00 AM – 10:00 PM",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact form data:", formData);

    setSuccess("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bakery-contact">

      {/* HERO SECTION */}

      <section className="contact-hero">

        {/* <header className="contact-navbar">
          <a href="/" className="bakery-logo">
            <span className="logo-icon">♨</span>
            <span>
              Sweet Haven
              <small>BAKERY</small>
            </span>
          </a>

          <nav className="contact-nav">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/menu">Menu</a>
            <a href="/gallery">Gallery</a>
            <a href="/contact" className="active">Contact</a>
          </nav>

          <a href="/cart" className="cart-icon">
            🛒
          </a>
        </header> */}

        <div className="hero-contents">
          <p className="hero-subtitle">
            <span></span>
            GET IN TOUCH  
            <span></span>
          </p>

          <h1 className="text-t">
            Contact <span>Us</span>
          </h1>

          <p className="hero-description">
            We'd love to hear from you!
            Let's share the sweetness together.
          </p>
        </div>

        

        <div className="hero-waves">

          <svg
            viewBox="0 0 1440 190"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            

            <path
              d="
                M0 45
                C170 100 250 125 400 95
                C550 65 630 135 780 125
                C950 110 1030 60 1180 90
                C1300 115 1370 65 1440 75
                L1440 190 L0 190 Z
              "
              fill="#F7D7BE"
            />

            

            <path
              d="
                M0 85
                C170 135 260 155 420 115
                C570 75 650 145 800 145
                C970 145 1040 90 1190 110
                C1320 130 1380 85 1440 95
                L1440 190 L0 190 Z
              "
              fill="#FFF5EC"
            />

          </svg>
        </div>

      </section>


      

      <section className="contact-main">

        

        <div className="cupcake-section">
          <img
            src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600"
            alt="Delicious bakery cupcakes"
          />

          <h3>
            Life is better
            <br />
            with cake
          </h3>

          <span className="cupcake-underline"></span>
        </div>


        

        <div className="contact-information">

          <p className="section-label">
            ─── OUR CONTACT DETAILS ───
          </p>

          <h2>Let's Stay Connected</h2>

          <p className="info-description">
            Have a question, feedback, or special request?
            <br />
            We're here to help!
          </p>

          <div className="details-list">

            {contactDetails.map((item, index) => (
              <div className="detail-card" key={index}>

                <div className="detail-icon">
                  {item.icon}
                </div>

                <div className="detail-text">
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>

              </div>
            ))}

          </div>
        </div>


        

        <div className="contact-form-wrapper">

          <div className="form-heading">
            <span>➤</span>
            Send Us a Message
          </div>

          <p className="form-description">
            Fill out the form below and we'll get back to you soon!
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-input-row">

              <input
                type="text"
                name="name"
                placeholder="♟  Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="✉  Your Email *"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <input
              type="text"
              name="subject"
              placeholder="◆  Subject"
              value={formData.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="☏  Your Message..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              ➤ &nbsp; Send Message &nbsp; →
            </button>

            {success && (
              <p className="success-message">
                {success}
              </p>
            )}

          </form>
        </div>

      </section>


      

      <section className="contact-bottom">

        <div className="map-section">
          <iframe
            title="Bakery location"
            src="https://www.google.com/maps?q=India&output=embed"
            loading="lazy"
          ></iframe>
        </div>

        <div className="social-section">

          <h3>Follow Us</h3>

          <p>
            Stay updated with our latest treats!
          </p>

          <div className="social-icons">
            <a href="#facebook">f</a>
            <a href="#instagram">◎</a>
            <a href="#youtube">▶</a>
            <a href="#pinterest">p</a>
          </div>

        </div>

        <div className="footer-art">
          <h3>
            Sweet Moments
            <br />
            Always! ♡
          </h3>

          <span>🥐</span>
        </div>

      </section>


      

      <footer className="contact-footer">
        © 2026 Sweet Cravings Bakery. All rights reserved.
        &nbsp; | &nbsp;
        Bake Happiness, Share Smiles ❤️
      </footer>

    </div>
  );
}

export default Contact;

