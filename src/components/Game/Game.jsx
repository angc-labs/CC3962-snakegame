import { useState, useCallback, useRef, useEffect } from 'react';
import Board       from '../Board/Board';
import Score       from '../Score/Score';
import StartScreen from '../StartScreen/StartScreen';
import Controls    from '../Controls/Controls';
import { useGameLoop } from '../../hooks/useGameLoop';
import { useKeyboard  } from '../../hooks/useKeyboard';
import './Game.css';

// ─── Constants ───────────────────────────────────────────────────────────────
const COLS = 25;
const ROWS = 20;

/** Base interval in ms between ticks (lower = faster) */
const BASE_SPEED = 150;

/** Speed up by this many ms per level */
const SPEED_STEP = 10;

/** Min allowed interval (max speed) */
const MIN_SPEED = 60;

/** Points needed to advance a level */
const POINTS_PER_LEVEL = 50;

// ─── Helpers ─────────────────────────────────────────────────────────────────
const randomFood = (snake) => {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
  } while (snake.some(s => s.x === pos.x && s.y === pos.y));
  return pos;
};

const initialState = () => {
  const snake = [
    { x: 12, y: 10 },
    { x: 11, y: 10 },
    { x: 10, y: 10 },
  ];
  return {
    snake,
    food:     randomFood(snake),
    dir:      { x: 1, y: 0 },
    score:    0,
    level:    1,
    gameOver: false,
    running:  false,
  };
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Game — main container. Holds all game state and orchestrates the loop.
 * Renders Board, Score, StartScreen, and Controls; passes data via props.
 */
export default function Game() {
  const [state, setState]       = useState(initialState);
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem('snakeHigh') || 0)
  );

  // Store pending direction in a ref so keystrokes between ticks are queued
  // without causing re-renders, and only the NEXT tick applies it.
  const pendingDir = useRef(state.dir);

  // ─── Input handling ──────────────────────────────────────────────────────
  const handleDirection = useCallback((newDir) => {
    // Prevent reversing directly into itself
    setState(prev => {
      const cur = pendingDir.current;
      if (cur.x + newDir.x === 0 && cur.y + newDir.y === 0) return prev;
      pendingDir.current = newDir;
      return prev; // no state change yet — applied on next tick
    });
  }, []);

  useKeyboard(handleDirection, state.running);

  // ─── Game loop ───────────────────────────────────────────────────────────
  const tickDelay = state.running && !state.gameOver
    ? Math.max(MIN_SPEED, BASE_SPEED - (state.level - 1) * SPEED_STEP)
    : null;

  useGameLoop(() => {
    setState(prev => {
      const { snake, food, score } = prev;
      const dir = pendingDir.current;

      // Calculate new head position
      const head = {
        x: snake[0].x + dir.x,
        y: snake[0].y + dir.y,
      };

      // Wall collision
      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) {
        return { ...prev, gameOver: true, running: false };
      }

      // Self collision
      if (snake.some(s => s.x === head.x && s.y === head.y)) {
        return { ...prev, gameOver: true, running: false };
      }

      const ate = head.x === food.x && head.y === food.y;
      const newSnake = ate
        ? [head, ...snake]            // keep tail when eating
        : [head, ...snake.slice(0, -1)]; // drop tail otherwise

      const newScore = ate ? score + 10 : score;
      const newLevel = 1 + Math.floor(newScore / POINTS_PER_LEVEL);
      const newFood  = ate ? randomFood(newSnake) : food;

      return {
        ...prev,
        snake:  newSnake,
        food:   newFood,
        dir,
        score:  newScore,
        level:  newLevel,
      };
    });
  }, tickDelay);

  // Update high score when game ends
  useEffect(() => {
    if (state.gameOver && state.score > highScore) {
      setHighScore(state.score);
      localStorage.setItem('snakeHigh', String(state.score));
    }
  }, [state.gameOver, state.score, highScore]);

  // ─── Actions ─────────────────────────────────────────────────────────────
  const startGame = useCallback(() => {
    const fresh = initialState();
    pendingDir.current = fresh.dir;
    setState({ ...fresh, running: true });
  }, []);

  // ─── Render ──────────────────────────────────────────────────────────────
  const showOverlay = !state.running;

  return (
    <div className="game-wrapper">
      <h1 className="game-title">SNAKE</h1>

      <Score score={state.score} highScore={highScore} level={state.level} />

      <div className="board-container">
        <Board
          cols={COLS}
          rows={ROWS}
          snake={state.snake}
          food={state.food}
          gameOver={state.gameOver}
        />

        {showOverlay && (
          <StartScreen
            isGameOver={state.gameOver}
            score={state.score}
            highScore={highScore}
            onStart={startGame}
          />
        )}
      </div>

      <Controls onDirection={handleDirection} disabled={!state.running} />

      <p className="keyboard-hint">ARROW KEYS / WASD TO MOVE</p>
    </div>
  );
}