export function Mark() {
  return (
    <svg
      className="mark"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <path
        fill="#d5b777"
        fillRule="evenodd"
        d="M24 0 48 24 24 48 0 24ZM24 8 40 24 24 40 8 24ZM24 13 35 24 24 35 13 24ZM24 21 27 24 24 27 21 24Z"
      />
      <path
        fill="#d5b777"
        d="M0 0H16L0 16ZM48 0H32L48 16ZM0 48V32L16 48ZM48 48H32L48 32Z"
      />
    </svg>
  );
}
export function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M5 19 19 5M5 5h14v14"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
      />
    </svg>
  );
}
