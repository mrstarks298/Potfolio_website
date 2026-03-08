import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const titles = ['Problem Solver', 'Full Stack Developer', 'Explorer', 'AI Enthusiast','Saurabh Agrahari'];
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = titles[currentTitle];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText !== currentWord) {
      // Typing
      timer = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
      }, 100);
    } else if (isDeleting && displayedText !== '') {
      // Deleting
      timer = setTimeout(() => {
        setDisplayedText(displayedText.substring(0, displayedText.length - 1));
      }, 50);
    } else if (!isDeleting && displayedText === currentWord) {
      // Pause before deleting
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedText === '') {
      // Move to next title
      setIsDeleting(false);
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitle, titles]);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <div className="availability">
            <span className="ping-dot"></span>
            Available for Internships
          </div>

          <h1>
            Hello, I'm <br />
            <span className="gradient-text">{displayedText}</span>
            <span className="name-separator">|</span>
          </h1>

          <p>
            AI Intern @ Acadza | B.Tech Computer Science | AI & ML Enthusiast
            crafting the future of automation.
          </p>

          <div className="hero-buttons">
            <button className="hire-btn">Hire Me</button>
            <button className="download-btn">
              📥 Download Resume
            </button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="image-glow"></div>
          <img
            src="/profile.jpeg"
            alt="Saurabh Agrahari"
            className="hero-img"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
