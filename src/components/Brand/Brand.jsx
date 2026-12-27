import "./brand.css";

function Brand({ className = "" }) {
  return (
    <a
      className={`brand ${className}`}
      href="#home"
      aria-label="Ibrahim Thebti, home"
    >
      <svg
        className="brand-mark"
        viewBox="0 0 60 60"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M15 3h30c6.6 0 12 5.4 12 12v27c0 6.6-5.4 12-12 12H16C8.8 54 4 49.2 4 42V16C4 8.8 8.8 3 15 3Z"
          fill="var(--color-brand-edge)"
          stroke="var(--color-navy)"
          strokeWidth="2"
        />
        <path
          d="M16 8h27c4.4 0 8 3.6 8 8v24c0 4.4-3.6 8-8 8H17c-4.4 0-8-3.6-8-8V17c0-5 2.8-9 7-9Z"
          fill="var(--color-brand-badge)"
        />
        <text
          x="30"
          y="37"
          fill="var(--color-brand-monogram)"
          fontFamily="var(--font-display)"
          fontSize="24"
          fontWeight="800"
          letterSpacing="-2"
          textAnchor="middle"
        >
          BT
        </text>
        <path
          d="m48 3 2.1 4.1L54 9l-3.9 1.9L48 15l-2-4.1L42 9l4-1.9L48 3Z"
          fill="var(--color-brand-star)"
        />
      </svg>
      <span className="brand-name">Ibrahim Thebti</span>
    </a>
  );
}

export default Brand;
