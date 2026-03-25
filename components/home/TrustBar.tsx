export default function TrustBar() {
  const badges = ["Free Estimates", "We Recycle & Donate What We Can"];

  return (
    <div
      style={{
        backgroundColor: "#121f12",
        borderTop: "1px solid rgba(76,175,80,0.15)",
        borderBottom: "1px solid rgba(76,175,80,0.15)",
        padding: "16px 20px",
        display: "flex",
        justifyContent: "center",
        gap: "12px",
        flexWrap: "wrap",
      }}
    >
      {badges.map((b) => (
        <span
          key={b}
          style={{
            backgroundColor: "rgba(76,175,80,0.12)",
            border: "1px solid rgba(76,175,80,0.35)",
            color: "#4CAF50",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.06em",
            padding: "6px 14px",
            borderRadius: "999px",
          }}
        >
          ✓ {b}
        </span>
      ))}
    </div>
  );
}
