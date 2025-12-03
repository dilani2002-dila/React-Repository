import React from "react";
import "./App.css";

function App() {
  return (
    <div className="page">
      
      <nav className="navbar">
        <h2 className="logo">&lt;Pearl/&gt;</h2>
        <ul className="nav-links">
          <li>HOME</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
          <li>BLOG</li>
          <li>SKILLS</li>
        </ul>
      </nav>

      <div className="container">

        <div className="social-bar">
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-linkedin"></i>
          <i className="fa-brands fa-facebook"></i>
        </div>

        <div className="hero-card">
          <p className="hi-there">Hi There</p>
          <h1>
            I’m <span className="name">Dilani Muththukkumar</span>
            <br />
            <span className="role">Frontend Developer</span>
          </h1>

          <div className="hero-content">
            <p className="description">
              A front-end developer creates the visual and interactive parts of a
              website using HTML, CSS, and JavaScript to ensure a smooth and
              responsive user experience.
            </p>

            <img
              src="your-image-url-here"
              alt="Dilani"
              className="profile-img"
            />
          </div>

          <button className="about-btn">About Me</button>
        </div>

        <div className="section-card">
          <h2 className="section-title">It’s me Dilani</h2>
        </div>

      </div>
    </div>
  );
}

export default App;
