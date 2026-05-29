import './Score.css';

/**
 * Score — displays current score, high score, and current level.
 *
 * Props:
 *   score    {number} — current game score
 *   highScore{number} — all-time high score (stored in parent state)
 *   level    {number} — current difficulty level
 */
export default function Score({ score, highScore, level }) {
  return (
    <div className="score-panel">
      <div className="score-item">
        <span className="score-label">SCORE</span>
        <span className="score-value accent">{String(score).padStart(6, '0')}</span>
      </div>
      <div className="score-item">
        <span className="score-label">BEST</span>
        <span className="score-value gold">{String(highScore).padStart(6, '0')}</span>
      </div>
      <div className="score-item">
        <span className="score-label">LEVEL</span>
        <span className="score-value">{level}</span>
      </div>
    </div>
  );
}