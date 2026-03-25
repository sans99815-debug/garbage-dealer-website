export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconSize = size === "sm" ? 20 : size === "lg" ? 36 : 28;
  const fontSize = size === "sm" ? "14px" : size === "lg" ? "26px" : "20px";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      {/* Trash bag SVG icon */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Bag body */}
        <path
          d="M8 10 C7 12 5 14 5 20 C5 27 8 30 16 30 C24 30 27 27 27 20 C27 14 25 12 24 10 Z"
          fill="#4CAF50"
          opacity="0.9"
        />
        {/* Tie/knot at top */}
        <path
          d="M13 10 Q16 6 19 10"
          stroke="#66BB6A"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Dollar sign */}
        <text x="16" y="22" textAnchor="middle" fill="#0d1a0d" fontSize="10" fontWeight="900" fontFamily="system-ui">$</text>
      </svg>

      {/* Wordmark */}
      <div
        style={{
          fontWeight: 900,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          lineHeight: 1,
          fontSize,
        }}
      >
        <span style={{ color: "#ffffff" }}>GARBAGE </span>
        <span style={{ color: "#4CAF50" }}>DEALER</span>
      </div>
    </div>
  );
}
