import './StartScreen.css';

/**
 * StartScreen — shown before the game starts or after game over.
 *
 * Props:
 *   isGameOver {boolean} — changes title/message if showing after a loss
 *   score      {number}  — last score (shown on game-over screen)
 *   highScore  {number}  — all-time best
 *   onStart    {Function}— callback to start/restart the game
 */
export default function StartScreen({ isGameOver, score, highScore, onStart }) {
  return (
    <div className="start-overlay">
      <div className="start-box">
        <div className="start-title">
          {isGameOver ? (
            <>
              <span className="title-dead">GAME</span>
              <span className="title-dead"> OVER</span>
            </>
          ) : (
            <>
              <span className="title-s">S</span>
              <span className="title-n">N</span>
              <span className="title-a">A</span>
              <span className="title-k">K</span>
              <span className="title-e">E</span>
            </>
          )}
        </div>

        {isGameOver && (
          <div className="gameover-scores">
            <p className="go-score">
              SCORE <span className="accent">{String(score).padStart(6, '0')}</span>
            </p>
            <p className="go-score">
              BEST &nbsp;<span className="gold">{String(highScore).padStart(6, '0')}</span>
            </p>
          </div>
        )}

        {!isGameOver && (
          <div className="controls-hint">
            <p>USE ARROW KEYS OR WASD</p>
            <p>TO CONTROL THE SNAKE</p>
          </div>
        )}

        <button className="start-btn" onClick={onStart}>
          {isGameOver ? '▶ PLAY AGAIN' : '▶ START GAME'}
        </button>

        {!isGameOver && (
          <p className="tip">TIP: EATING FOOD INCREASES YOUR LEVEL AND SPEED</p>
        )}
      </div>
    </div>
  );
}