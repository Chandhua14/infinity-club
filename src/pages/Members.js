import React from "react";
import "../pages/Members.css";

const Members = () => {
  const members = [
    { name: "Chandan KN", role: "President", sem: "6" },
    { name: "Swasthik", role: "Vice President", sem: "6" },
    { name: "Riya", role: "Secretary", sem: "5" },
    { name: "Aditya", role: "Member", sem: "5" },
    { name: "Sneha", role: "Member", sem: "6" },
    // Add more members here
  ];

  return (
    <div className="members">
      <h1>Club Members</h1>
      <div className="members-table">
        <div className="members-header">
          <span>Name</span>
          <span>Role</span>
          <span>Semester</span>
        </div>
        {members.map((member, index) => (
          <div className="member-row" key={index}>
            <span>{member.name}</span>
            <span>{member.role}</span>
            <span>{member.sem}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
