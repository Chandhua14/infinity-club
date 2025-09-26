import React, { useState } from "react";
import "./Games.css";

function Games() {
  const [activeGame, setActiveGame] = useState(null);

  const games = [
    {
      id: 1,
      name: "PUBG",
      image: "/pubg.jpg",
      icon: "🎯",
      color: "#FF6B35",
      description: "PUBG helps students improve teamwork and strategic thinking.",
      benefits: [
        "Enhanced collaboration skills for group projects",
        "Improved problem-solving under pressure",
        "Better strategic planning abilities",
        "Develops situational awareness",
      ],
      skills: ["Teamwork", "Strategy", "Communication", "Leadership"],
    },
    {
      id: 2,
      name: "Free Fire",
      image: "/free fire.jpg",
      icon: "⚡",
      color: "#FFD166",
      description: "Free Fire teaches students quick decision-making and focus.",
      benefits: [
        "Faster decision-making in academic situations",
        "Improved time management during exams",
        "Enhanced focus during lectures and study sessions",
        "Better multitasking capabilities",
      ],
      skills: ["Quick Thinking", "Focus", "Time Management", "Adaptability"],
    },
    {
      id: 3,
      name: "Call of Duty",
      image: "/call of duty.jpg",
      icon: "🎖️",
      color: "#118AB2",
      description: "COD builds leadership qualities and communication skills.",
      benefits: [
        "Stronger leadership in college clubs and events",
        "Effective communication with peers and professors",
        "Better event organization and planning skills",
        "Enhanced ability to guide and mentor others",
      ],
      skills: ["Leadership", "Communication", "Coordination", "Mentoring"],
    },
  ];

  return (
    <div className="games-page">
      {/* Hero Section */}
      <section className="games-hero">
        <div className="hero-content">
          <h1 className="games-title">
            <span className="title-icon">🎮</span>
            <span className="title-text">Games Arena</span>
          </h1>
          {/* <p className="games-subtitle">
            Explore how gaming builds essential skills that translate directly to
            college success and beyond. Level up your abilities while having fun!
          </p> */}
          <div className="stats-bar">{/* Add stats if needed */}</div>
        </div>
        <div className="hero-visual">
          <div className="floating-game-icons">
            <div className="game-icon">🎯</div>
            <div className="game-icon">⚡</div>
            <div className="game-icon">🎖️</div>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="games-section">
        <div className="section-header">
          <h2>Featured Games</h2>
          <p>Discover how each game contributes to your personal and academic development</p>
        </div>

        <div className="games-container">
          {games.map((game) => (
            <div
              key={game.id}
              className={`game-card ${activeGame === game.id ? "active" : ""}`}
              onMouseEnter={() => setActiveGame(game.id)}
              onMouseLeave={() => setActiveGame(null)}
              style={{ "--accent-color": game.color }}
            >
              <div className="card-header">
                <div className="game-icon-wrapper">
                  <span className="game-icon-large">{game.icon}</span>
                </div>
                <h3>{game.name}</h3>
                <div className="skill-tags">
                  {game.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="card-image">
                <img
                  src={game.image}
                  alt={game.name}
                  className="game-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/360x200?text=Image+Not+Found";
                  }}
                />
                <div className="game-overlay"></div>
              </div>

              <div className="card-content">
                <p className="game-description">{game.description}</p>
                <div className="benefits-list">
                  <h4>College Benefits:</h4>
                  <ul>
                    {game.benefits.map((benefit, index) => (
                      <li key={index}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card-footer">
                <button className="play-button">Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Transfer Section */}
      <section className="skills-section">
        <div className="section-header">
          <h2>From Gaming to Real World Skills</h2>
          <p>How gaming abilities translate to academic and career success</p>
        </div>

        <div className="skills-grid">
          <div className="skill-item">
            <div className="skill-icon">🧠</div>
            <h3>Critical Thinking</h3>
            <p>Games train you to analyze situations and make strategic decisions quickly.</p>
          </div>

          <div className="skill-item">
            <div className="skill-icon">👥</div>
            <h3>Team Collaboration</h3>
            <p>Multiplayer games teach effective communication and teamwork dynamics.</p>
          </div>

          <div className="skill-item">
            <div className="skill-icon">⚡</div>
            <h3>Quick Decision Making</h3>
            <p>Fast-paced games improve your ability to make decisions under pressure.</p>
          </div>

          <div className="skill-item">
            <div className="skill-icon">🎯</div>
            <h3>Goal Orientation</h3>
            <p>Game objectives teach project planning and milestone achievement.</p>
          </div>
        </div>
      </section>

      {/* Tournament Section */}
      <section className="tournament-section">
        <div className="tournament-card">
          <div className="tournament-content">
            <h2>Upcoming Tournament</h2>
            <h3>College Gaming Championship 2025</h3>
            <p>Join our next big event with exciting prizes and recognition!</p>
            <div className="tournament-details">
              <div className="detail">
                <span className="detail-label">Date:</span>
                <span className="detail-value"></span>
              </div>
              <div className="detail">
                <span className="detail-label">Prize Pool:</span>
                <span className="detail-value"></span>
              </div>
              <div className="detail">
                <span className="detail-label">Games:</span>
                <span className="detail-value">PUBG, Free Fire, COD</span>
              </div>
            </div>
            <button className="register-button">Register Now</button>
          </div>
          <div className="tournament-visual">
            <div className="trophy">🏆</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Games;