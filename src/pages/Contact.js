import React from "react";
import "../pages/Contact.css"; // Can keep the same CSS

const Programs = () => {
  const programs = [
    { name: "Gaming Tournament", date: "", description: "PUBG and Free Fire competition for all students." },
    { name: "Coding Workshop", date: "", description: "Learn JavaScript and React basics with hands-on practice." },
    { name: "Editing Bootcamp", date: "", description: "Video and photo editing session using popular software." },
    { name: "Club Meet & Orientation", date: "", description: "Meet the new members and discuss club plans." },
    // Add more upcoming programs here
  ];

  return (
    <div className="contact">
      <h1>Upcoming Programs</h1>
      <div className="programs-list">
        {programs.map((program, index) => (
          <div className="program-card" key={index}>
            <h2>{program.name}</h2>
            <p><strong>Date:</strong> {program.date}</p>
            <p>{program.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;
