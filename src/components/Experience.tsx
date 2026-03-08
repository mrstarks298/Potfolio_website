import React from 'react';
import './Experience.css';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <h2>
          <span className="exp-icon">💼</span> Experience
        </h2>

        <div className="experience-lines">
          <h3>AI Intern</h3>
          <p className="company">Acadza</p>

          <p className="exp-point"><span className="highlight">OCR Pipeline:</span> Designed and implemented an OCR-driven PDF extraction pipeline for automated data processing.</p>
          <p className="exp-point"><span className="highlight">Duplicate Detection System:</span> Designed a semantic similarity engine to filter 150K+ records with flexible thresholds.</p>
          <p className="exp-point"><span className="highlight">Data Processing:</span> Automated PDF-to-JSONL pipeline with chunking, embeddings, and structured topic tagging.</p>
          <p className="exp-point"><span className="highlight">Classification System:</span> Created a vector-embedding classifier to auto-categorize extracted questions by subject and topic.</p>
          <p className="exp-point"><span className="highlight">Tools and Technologies:</span> Python, OpenAI API, OCR, vector embeddings, database management, and similarity models.</p>
          <p className="exp-point">Developed multiple coaching institutes&apos; websites.</p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
