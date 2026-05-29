import Snake from '../Snake/Snake';
import Food from '../Food/Food';
import './Board.css';

const CELL_SIZE = 20; // px — also declared in CSS as --cell

/**
 * Board — the game grid. Renders the grid background, snake, and food.
 *
 * Props:
 *   cols      {number}       — horizontal cell count
 *   rows      {number}       — vertical cell count
 *   snake     {Array<{x,y}>} — snake segments (head-first)
 *   food      {x, y}        — food position
 *   gameOver  {boolean}      — flashes board red when true
 */
export default function Board({ cols, rows, snake, food, gameOver }) {
  const width  = cols * CELL_SIZE;
  const height = rows * CELL_SIZE;

  return (
    <div
      className={`board ${gameOver ? 'board--gameover' : ''}`}
      style={{ width, height }}
    >
      {/* Dot grid background */}
      <div className="board-grid" style={{ width, height }} />

      {/* Game entities */}
      <Snake segments={snake} cellSize={CELL_SIZE} />
      <Food  position={food}  cellSize={CELL_SIZE} />
    </div>
  );
}