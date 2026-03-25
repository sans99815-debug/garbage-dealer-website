"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundColor: "#0d1a0d",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(36px, 8vw, 72px)",
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          color: "#ffffff",
          marginBottom: "20px",
          maxWidth: "700px",
        }}
      >
        South Jersey&apos;s Fastest<br />
        <span style={{ color: "#4CAF50" }}>Junk Removal</span>
      </h1>

      <p
        style={{
          fontSize: "clamp(18px, 3vw, 22px)",
          color: "#a5c9a5",
          marginBottom: "40px",
          maxWidth: "480px",
          lineHeight: 1.5,
        }}
      >
        We haul it. You forget it ever existed.
      </p>

      <Link
        href="/estimate"
        style={{
          display: "inline-block",
          backgroundColor: "#4CAF50",
          color: "#ffffff",
          fontWeight: 800,
          fontSize: "18px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "18px 40px",
          borderRadius: "0",
          textDecoration: "none",
          transition: "background 0.2s ease",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#66BB6A")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
      >
        GET MY FREE ESTIMATE →
      </Link>
    </section>
  );
}
