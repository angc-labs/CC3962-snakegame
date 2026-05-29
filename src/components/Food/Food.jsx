import './Food.css';

/**
 * Food — renders the food item on the board.
 *
 * Props:
 *   position {x, y} — grid coordinates of the food
 *   cellSize {number} — pixel size of each cell
 */
export default function Food({ position, cellSize }) {
  const style = {
    left: position.x * cellSize,
    top:  position.y * cellSize,
    width:  cellSize,
    height: cellSize,
  };

  return (
    <div className="food" style={style}>
      <div className="food-inner" />
    </div>
  );
}