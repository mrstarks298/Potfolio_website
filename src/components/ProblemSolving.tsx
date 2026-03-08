import React from 'react';
import './ProblemSolving.css';

const ProblemSolving: React.FC = () => {
  const leetcodeStats = {
    total: 260,
    easy: 165,
    medium: 93,
    hard: 2,
    attempting: 3,
  };

  const geeksforgeeksStats = {
    total: 237,
    score: 665,
    instituteRank: 21,
  };

  return (
    <section className="problem-solving">
      <div className="ps-container">
        <div className="ps-content">
          <div className="ps-image-section">
            <img src="/worrer.jpg" alt="Problem Solving" className="ps-image" />
          </div>

          <div className="ps-stats-section">
            <h2>Problem Solving</h2>
            <p className="ps-intro">
              I actively practice competitive programming on LeetCode with a strong focus on data 
              structures, algorithms, and problem-solving consistency. Through disciplined practice 
              and continuous learning, I have achieved the <span className="accent-text">Knight</span> level on LeetCode.
            </p>

            {/* LeetCode Stats */}
            <div className="stats-card">
              <h3 className="stats-title">Problem Stats From Leetcode 🔓</h3>
              
              <div className="total-solved">
                <span className="label">Total Problems Solved till now</span>
                <span className="number">{leetcodeStats.total}</span>
              </div>

              <div className="difficulty-stats">
                <div className="difficulty">
                  <span className="difficulty-name">Easy</span>
                  <span className="difficulty-count">{leetcodeStats.easy}</span>
                </div>
                <div className="difficulty">
                  <span className="difficulty-name">Med.</span>
                  <span className="difficulty-count">{leetcodeStats.medium}</span>
                </div>
                <div className="difficulty">
                  <span className="difficulty-name">Hard</span>
                  <span className="difficulty-count">{leetcodeStats.hard}</span>
                </div>
              </div>

              <div className="global-ranking">
                <span className="label">Currently Attempting</span>
                <span className="number">{leetcodeStats.attempting}</span>
              </div>
            </div>

            {/* GeeksforGeeks Stats */}
            <div className="stats-card">
              <h3 className="stats-title">Problem Stats From GeeksforGeeks 👨‍💻</h3>
              
              <div className="total-solved">
                <span className="label">Total Problems Solved till now</span>
                <span className="number">{geeksforgeeksStats.total}</span>
              </div>

              <div className="gfg-score">
                <span className="label">Coding Score</span>
                <span className="number">{geeksforgeeksStats.score}</span>
              </div>

              <div className="global-ranking">
                <span className="label">Institute Rank</span>
                <span className="number">{geeksforgeeksStats.instituteRank}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolving;
