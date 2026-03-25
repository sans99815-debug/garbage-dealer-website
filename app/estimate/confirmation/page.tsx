"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function ConfirmationContent() {
  const params = useSearchParams();
  let data: Record<string, string> = {};
  try {
    data = JSON.parse(decodeURIComponent(params.get("data") ?? "{}"));
  } catch {
    // ignore
  }

  return (
    <div
      style={{
        backgroundColor: "#0d1a0d",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "480px", width: "100%", textAlign: "center" }}>
        {/* Animated checkmark */}
        <div className="check-wrap" style={{ marginBottom: "28px" }}>
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="40" cy="40" r="38" stroke="#4CAF50" strokeWidth="3" opacity="0.3" />
            <path
              className="check-path"
              d="M22 40 L34 52 L58 28"
              stroke="#4CAF50"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        <h1
          style={{
            fontSize: "clamp(32px, 8vw, 48px)",
            fontWeight: 900,
            color: "#4CAF50",
            marginBottom: "14px",
            letterSpacing: "-0.02em",
          }}
        >
          You&apos;re all set!
        </h1>
        <p style={{ color: "#a5c9a5", fontSize: "17px", lineHeight: 1.7, marginBottom: "36px" }}>
          We received your estimate request and will be in touch shortly.
        </p>

        {/* Summary card */}
        {data.county && (
          <div
            style={{
              backgroundColor: "#1a2e1a",
              border: "1px solid rgba(76,175,80,0.2)",
              padding: "20px 24px",
              marginBottom: "24px",
              textAlign: "left",
            }}
          >
            <p style={{ color: "#6a9a6a", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "14px" }}>
              Your Request
            </p>
            {[
              { label: "Location", value: `${data.town ? data.town + ", " : ""}${data.county}` },
              { label: "Address", value: data.address ? `${data.address}${data.city ? ", " + data.city : ""}, NJ ${data.zip ?? ""}` : null },
              { label: "Budget", value: data.budget },
              { label: "Name", value: data.name },
              { label: "Phone", value: data.phone },
            ]
              .filter((r) => r.value)
              .map((row) => (
                <div key={row.label} style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
                  <span style={{ color: "#6a9a6a", fontSize: "13px", minWidth: "70px" }}>{row.label}:</span>
                  <span style={{ color: "#ffffff", fontSize: "14px", fontWeight: 600 }}>{row.value}</span>
                </div>
              ))}
          </div>
        )}

        <p style={{ color: "#6a9a6a", fontSize: "14px", marginBottom: "32px", lineHeight: 1.6 }}>
          We typically respond within a few hours during business hours.
        </p>

        <Link
          href="/estimate"
          style={{
            display: "inline-block",
            backgroundColor: "transparent",
            color: "#4CAF50",
            fontWeight: 800,
            fontSize: "15px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "14px 32px",
            border: "2px solid #4CAF50",
            textDecoration: "none",
          }}
        >
          Submit Another Estimate
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            backgroundColor: "#0d1a0d",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ color: "#4CAF50" }}>Loading...</p>
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
