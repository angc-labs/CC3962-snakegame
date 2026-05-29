import './Controls.css';

/**
 * Controls — on-screen D-pad for mobile / touch users.
 *
 * Props:
 *   onDirection {Function} — called with {x, y} direction vector
 *   disabled    {boolean}  — grey out when game is not running
 */
export default function Controls({ onDirection, disabled }) {
  const dirs = [
    { label: '▲', dir: { x: 0,  y: -1 }, pos: 'up'    },
    { label: '◀', dir: { x: -1, y:  0 }, pos: 'left'  },
    { label: '▼', dir: { x: 0,  y:  1 }, pos: 'down'  },
    { label: '▶', dir: { x: 1,  y:  0 }, pos: 'right' },
  ];

  return (
    <div className={`controls ${disabled ? 'controls--disabled' : ''}`}>
      {dirs.map(({ label, dir, pos }) => (
        <button
          key={pos}
          className={`ctrl-btn ctrl-${pos}`}
          onClick={() => !disabled && onDirection(dir)}
          aria-label={pos}
        >
          {label}
        </button>
      ))}
    </div>
  );
}