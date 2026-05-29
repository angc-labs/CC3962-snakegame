import './Snake.css';

/**
 * Snake — renders every segment of the snake.
 *
 * Props:
 *   segments  {Array<{x,y}>} — ordered array of grid coordinates (head first)
 *   cellSize  {number}       — pixel size of each cell
 */
export default function Snake({ segments, cellSize }) {
  return (
    <>
      {segments.map((seg, index) => {
        const isHead = index === 0;
        const style = {
          left:   seg.x * cellSize,
          top:    seg.y * cellSize,
          width:  cellSize,
          height: cellSize,
        };

        return (
          <div
            key={`seg-${index}`}
            className={`snake-segment ${isHead ? 'snake-head' : 'snake-body'}`}
            style={style}
          >
            <div className="segment-inner" />
          </div>
        );
      })}
    </>
  );
}