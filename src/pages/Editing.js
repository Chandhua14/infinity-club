import React from "react";
import "../pages/Editing.css";

const Editing = () => {
  return (
    <div className="editing">
      <h1>Editing Section</h1>
      <p>
        Our Editing section helps students develop skills in video and photo editing.
        Students learn to use tools like Adobe Premiere, Photoshop, and free alternatives
        to create professional-quality content.
      </p>

      <h2>How Students Benefit</h2>
      <ul>
        <li>Enhances creativity and storytelling skills.</li>
        <li>Helps in making college event videos and club promotions.</li>
        <li>Provides practical experience that can be used in internships or projects.</li>
        <li>Encourages teamwork as students collaborate on editing projects.</li>
        <li>Builds confidence in using editing software and digital tools.</li>
      </ul>

      <div className="editing-gallery">
        <h3>Student Work Examples</h3>
        <p>Photos and videos edited by our students are showcased here.</p>
        {/* You can later add images/videos here */}
      </div>
    </div>
  );
};

export default Editing;
