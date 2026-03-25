import Link from "next/link";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import HowItWorks from "@/components/home/HowItWorks";
import ServiceArea from "@/components/home/ServiceArea";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <ServiceArea />

        {/* Final CTA */}
        <section
          style={{
            backgroundColor: "#0d1a0d",
            borderTop: "1px solid rgba(76,175,80,0.15)",
            padding: "80px 20px",
            textAlign: "center",
          }}
        >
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
              textDecoration: "none",
              width: "100%",
              maxWidth: "400px",
              textAlign: "center",
            }}
          >
            GET MY FREE ESTIMATE →
          </Link>
          <p style={{ color: "#6a9a6a", fontSize: "13px", marginTop: "12px" }}>
            Takes less than 2 minutes
          </p>
        </section>
      </main>
    </>
  );
}
