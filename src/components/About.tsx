import React, { useState } from 'react';
import './About.css';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState('skills');

  const techStack = [
    {
      category: 'Languages',
      skills: ['C++', 'C', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'Python'],
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication & Authorization'],
    },
    {
      category: 'Databases',
      skills: ['MongoDB', 'MySQL'],
    },
    {
      category: 'DevOps & Tools',
      skills: ['Git', 'GitHub', 'Docker (Basics)', 'Postman'],
    },
    {
      category: 'Core Concepts',
      skills: ['Data Structures & Algorithms (DSA)', 'OOP', 'DBMS', 'OS', 'Low-Level Design (LLD)'],
    },
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          {/* Left side - Image placeholder */}
          <div className="about-image-container">
            <div className="about-image-placeholder">
              <img src="/profilee.jpg" alt="Profile" />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="about-text-container">
            <h2>About Me</h2>
            <p className="about-bio">
              I am pursuing B.Tech in Computer Science and Engineering at Shri Ramswaroop Memorial University(SRMU), Lucknow, with strong foundations in Data Structures and Algorithms and hands-on experience in full-stack web development. I enjoy building scalable, user-focused applications using modern technologies.
            </p>

            <p className="about-bio">
              I am a tech explorer and an AI enthusiast.
            </p>
            
            <p className="about-bio highlight">
              I have solved <span className="accent-text">260 problems</span> on LeetCode, which has strengthened my problem-solving skills and ability to write efficient, maintainable code. I am a continuous learner and am actively seeking opportunities to contribute to real-world projects and grow as an engineer.
            </p>

            {/* Tabs Navigation */}
            <div className="tabs-navigation">
              <button 
                className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button 
                className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                onClick={() => setActiveTab('education')}
              >
                Education
              </button>
              <button 
                className={`tab-btn ${activeTab === 'certifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('certifications')}
              >
                Certifications
              </button>
            </div>

            {/* Skills Tab Content */}
            {activeTab === 'skills' && (
              <div className="skills-content">
                {techStack.map((category, index) => (
                  <div key={index} className="skill-category">
                    <h4>{category.category}:</h4>
                    <p>{category.skills.join(', ')}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education Tab Content */}
            {activeTab === 'education' && (
              <div className="education-content">
                <div className="education-item">
                  <h4>B.Tech in Computer Science and Engineering</h4>
                  <p className="institution">Shri Ramswaroop Memorial University(SRMU), Lucknow</p>
                </div>
                <div className="education-item">
                  <h4>Senior Secondary Education (Class XII)</h4>
                  <p className="institution">Jawahar Navodata Vidyalaya Mirzapur</p>
                  <p className="year">2020 - 2021</p>
                </div>
                <div className="education-item">
                  <h4>Secondary Education (Class X)</h4>
                  <p className="institution">Jawahar Navodata Vidyalaya Mirzapur</p>
                  <p className="year">2018 - 2019</p>
                </div>
              </div>
            )}

            {/* Certifications Tab Content */}
            {activeTab === 'certifications' && (
              <div className="certifications-content">
                <ul className="certification-list">
                  <li>
                    <strong>FLY program</strong>
                    <span> — organised by FFE 2025</span>
                  </li>
                  <li>
                    <strong>Introduction to Postman</strong>
                  </li>
                  <li>
                    <strong>English Bolo Program</strong>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
