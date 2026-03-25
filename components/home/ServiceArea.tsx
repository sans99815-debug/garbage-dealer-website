const TOWNS = [
  "Sewell", "Deptford", "Glassboro", "Mantua", "Pitman",
  "Turnersville", "Woodbury", "Blackwood", "Voorhees", "Pennsville",
];

export default function ServiceArea() {
  return (
    <section
      style={{
        backgroundColor: "#121f12",
        borderTop: "1px solid rgba(76,175,80,0.15)",
        padding: "80px 20px",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 900,
            color: "#ffffff",
            marginBottom: "12px",
            letterSpacing: "-0.02em",
          }}
        >
          Serving Gloucester, Camden &amp; Salem Counties, NJ
        </h2>
        <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "24px" }}>
          Including: {TOWNS.join(", ")}, and more.
        </p>
        <p style={{ color: "#6a9a6a", fontSize: "15px", marginBottom: "40px" }}>
          Not sure if we serve your area? Start your estimate and we&apos;ll let you know.
        </p>
      </div>
    </section>
  );
}
