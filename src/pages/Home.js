import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="home-title">
              <span className="title-accent">Welcome to</span>
              <span className="title-main">Infinity Club</span>
              <span className="title-emoji">🎮</span>
            </h1>
            <p className="home-subtitle">
              Explore Free Fire, PUBG, COD, Editing, and Coding with us! 
              Join a community where passion meets innovation.
            </p>
         
          </div>
          <div className="hero-visual">
            <div className="floating-icons">
              <div className="icon game">🎯</div>
              <div className="icon code">💻</div>
              <div className="icon edit">🎬</div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="arrow"></div>
        </div>
      </section>

      {/* About Club */}
      <section className="about-club">
        <div className="section-header">
          <h2>About the Club</h2>
          <div className="section-divider"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              The Gaming & Coding Club is a vibrant community for gamers, editors, and coders 
              to come together, learn, and showcase their skills. 
              We organize tournaments, coding challenges, editing workshops, 
              and fun events to help members grow in both gaming and technology.
            </p>
            <div className="club-stats">
              {/* <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Active Members</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Events Hosted</div>
              </div>
              <div className="stat">
                <div className="stat-number">10+</div>
                <div className="stat-label">Games Supported</div>
              </div> */}
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <div className="gaming-scene">
                <div className="character"></div>
                <div className="screen"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>What We Offer</h2>
          <div className="section-divider"></div>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Gaming Tournaments</h3>
            <p>Compete in exciting tournaments for Free Fire, PUBG, COD and more with amazing prizes.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Coding Workshops</h3>
            <p>Learn programming languages, build projects, and participate in hackathons.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎬</div>
            <h3>Editing Sessions</h3>
            <p>Master video editing, graphic design, and content creation techniques.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Community Events</h3>
            <p>Connect with like-minded individuals and build lasting friendships.</p>
          </div>
        </div>
      </section>

      {/* Club Coordinator */}
      <section className="coordinator">
        <div className="section-header">
          <h2>Club Coordinator</h2>
          <div className="section-divider"></div>
        </div>
        <div className="coordinator-card">
          <div className="coordinator-image">
            <div className="avatar"></div>
          </div>
          <div className="coordinator-info">
            <h3>Mr. [Coordinator Name]</h3>
            <p className="coordinator-role">Coordinator of Infinity Club</p>
            {/* <p className="coordinator-bio">
              Passionate about gaming and technology, dedicated to helping students 
              develop their skills and explore new opportunities in the digital world.
            </p> */}
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>coordinator@example.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+91 98765 43210</span>
              </div>
            </div>
            <button className="contact-button">Get in Touch</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Join the Adventure?</h2>
          <p>Become a part of our growing community today!</p>
          <button className="cta-button large">Join Our Club Now</button>
        </div>
      </section>
    </div>
  );
}

export default Home;