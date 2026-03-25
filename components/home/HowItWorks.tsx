const STEPS = [
  {
    num: "01",
    title: "Tell us about your junk",
    desc: "Describe what needs to go — furniture, appliances, debris, or a full cleanout.",
  },
  {
    num: "02",
    title: "Get your estimate",
    desc: "We'll quote based on volume and get back to you fast.",
  },
  {
    num: "03",
    title: "We haul it away",
    desc: "Fast, clean, done. We recycle and donate what we can.",
  },
];

export default function HowItWorks() {
  return (
    <section
      style={{
        backgroundColor: "#0d1a0d",
        padding: "80px 20px",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 900,
            color: "#ffffff",
            marginBottom: "12px",
            letterSpacing: "-0.02em",
          }}
        >
          How It Works
        </h2>
        <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "48px" }}>
          Three steps between you and a cleaner space.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {STEPS.map((s) => (
            <div
              key={s.num}
              style={{
                backgroundColor: "#1a2e1a",
                border: "1px solid rgba(76,175,80,0.2)",
                padding: "28px 24px",
                borderRadius: "0",
              }}
            >
              <div
                style={{
                  fontSize: "32px",
                  fontWeight: 900,
                  color: "#4CAF50",
                  marginBottom: "12px",
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: "8px",
                }}
              >
                {s.title}
              </h3>
              <p style={{ color: "#a5c9a5", fontSize: "15px", lineHeight: 1.6 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
