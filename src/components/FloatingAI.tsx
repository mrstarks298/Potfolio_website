import React from 'react';
import './FloatingAI.css';

const FloatingAI: React.FC = () => {
  return (
    <button className="ai-button" title="AI Assistant">
      🤖
      <div className="ai-tooltip">Hi! I'm Saurabh's AI assistant. How can I help?</div>
    </button>
  );
};

export default FloatingAI;
