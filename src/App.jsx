import React, { useState } from "react";
import "./App.css"; // Import the CSS file

function App() {
  const [activeTab, setActiveTab] = useState("Home");

  const teamMembers = [
    { name: "Ellis Van Staden", role: "Team Leader & React Developer" },
    { name: "Rahul Van Wyk", role: "Backend Developer & OOP Specialist" },
    { name: "Adriano Van Neel", role: "UI/UX Designer" },
    { name: "Charlie Wildschutt", role: "Frontend Developer & CSS Animations" },
    { name: "Conway Van Staden", role: "Database & API Integration" },
  ];

  const tabs = ["Home", "OOP Concepts", "Projects", "Services", "About", "Contact"];

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1 className="logo">GreenByte Developers</h1>
        <ul>
          {tabs.map((tab) => (
            <li
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </nav>

      <div className="tab-content">
        {activeTab === "Home" && (
          <div className="home">
            <h2>Welcome to GreenByte Developers</h2>
            <p>
              Exploring Object-Oriented Programming (OOP) concepts and building modern web apps with React, CSS, and APIs.
            </p>
          </div>
        )}

        {activeTab === "OOP Concepts" && (
          <div className="oop-concepts">
            <h2>OOP Concepts</h2>
            <ul>
              <li>Classes & Objects</li>
              <li>Inheritance</li>
              <li>Encapsulation</li>
              <li>Polymorphism</li>
              <li>Abstraction</li>
            </ul>
          </div>
        )}

        {activeTab === "Projects" && (
          <div className="projects">
            <h2>Our Projects</h2>
            <p>We develop web applications demonstrating OOP principles and modern design.</p>
          </div>
        )}

        {activeTab === "Services" && (
          <div className="services">
            <h2>What We Do</h2>
            <ul>
              <li>Web Development (React & Node.js)</li>
              <li>UI/UX Design</li>
              <li>Database Design & API Integration</li>
              <li>CSS Animations & Interactive Features</li>
              <li>Team Collaboration & Agile Practices</li>
              <li>OOP Tutoring & Workshops</li>
            </ul>
          </div>
        )}

        {activeTab === "About" && (
          <div className="about">
            <h2>Meet the Team</h2>
            <div className="team-container">
              {teamMembers.map((member) => (
                <div className="team-card" key={member.name}>
                  <div className="avatar">{member.name[0]}</div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Contact" && (
          <div className="contact">
            <h2>Contact Us</h2>
            <p>Email: info@greenbyte.dev</p>
            <p>Phone: +27 62 994 1335</p>
          </div>
        )}
      </div>

      <footer className="footer">
        &copy; 2026 GreenByte Developers. All rights reserved. Created by Ellis Van Staden
      </footer>
    </div>
  );
}

export default App;
