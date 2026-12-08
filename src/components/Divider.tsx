import './Divider.css';

function StarMark() {
  return (
    <svg
      className="divider-star"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
      />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <StarMark />
      <span className="divider-line" />
      <StarMark />
    </div>
  );
}
