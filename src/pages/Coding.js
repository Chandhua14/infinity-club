import React from "react";
import "./Coding.css";

function Coding() {
  return (
    <div className="coding-page">
      {/* Hero Section */}
      <section className="coding-hero">
        <div className="hero-content">
          <h1 className="coding-title">
            <span className="title-icon">💻</span>
            <span className="title-text">Coding Arena</span>
          </h1>
        
        
        </div>
        <div className="hero-visual">
          <div className="code-animation">
            <div className="code-line"></div>
            <div className="code-line"></div>
            <div className="code-line"></div>
            <div className="code-line"></div>
          </div>
        </div>
      </section>

      {/* About Coding */}
      <section className="coding-about">
        <div className="section-header">
          <h2>About Coding</h2>
          <div className="section-divider"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              In our club, students learn programming languages, build projects, 
              and participate in hackathons. We also focus on web development, 
              app development, and algorithms to sharpen skills for the future.
            </p>
            <div className="skills-list">
              <span className="skill-tag">Web Development</span>
              <span className="skill-tag">App Development</span>
              <span className="skill-tag">Algorithms</span>
              <span className="skill-tag">Hackathons</span>
            </div>
          </div>
          <div className="about-visual">
            <div className="floating-icon">🚀</div>
            <div className="floating-icon">💡</div>
            <div className="floating-icon">🔧</div>
          </div>
        </div>
      </section>

      {/* How it Helps */}
      <section className="coding-help">
        <div className="section-header">
          <h2>How Coding Helps Students</h2>
          <div className="section-divider"></div>
        </div>
        <div className="coding-cards">
          <div className="coding-card">
            <div className="card-icon">🧠</div>
            <h3>Problem Solving</h3>
            <p>
              Coding improves logical thinking and analytical skills, 
              which help in academics and competitive exams.
            </p>
            <div className="card-footer">
              <span className="learn-more">Learn more →</span>
            </div>
          </div>

          <div className="coding-card">
            <div className="card-icon">📚</div>
            <h3>Projects</h3>
            <p>
              Students can build websites, apps, and tools that support 
              college activities and enhance their portfolio.
            </p>
            <div className="card-footer">
              <span className="learn-more">Learn more →</span>
            </div>
          </div>

          <div className="coding-card">
            <div className="card-icon">💼</div>
            <h3>Career & Placements</h3>
            <p>
              Learning coding opens doors to internships, job opportunities, 
              and prepares students for technical interviews.
            </p>
            <div className="card-footer">
              <span className="learn-more">Learn more →</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section
      <section className="coding-stats">
        <div className="stat-item">
          <div className="stat-number">500+</div>
          <div className="stat-label">Students Trained</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Projects Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10+</div>
          <div className="stat-label">Hackathons Won</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">30+</div>
          <div className="stat-label">Internships Secured</div>
        </div>
      </section> */}
    </div>
  );
}

export default Coding;