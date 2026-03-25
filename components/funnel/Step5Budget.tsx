"use client";

import { useState } from "react";
import type { FunnelState } from "./FunnelShell";
import { sendEstimateEmail, buildMailtoFallback } from "@/lib/emailjs";

const BUDGETS = [
  { label: "Under $100", sub: "Single small item" },
  { label: "$100 – $200", sub: "A few items" },
  { label: "$200 – $400", sub: "Medium load" },
  { label: "$400 – $600", sub: "Large load" },
  { label: "$600+", sub: "Full truck / major cleanout" },
  { label: "I have no idea", sub: "Just give me a quote" },
];

interface Props {
  budget: string;
  name: string;
  phone: string;
  email: string;
  funnelState: FunnelState;
  onChange: (budget: string, name: string, phone: string, email: string) => void;
  onSubmit: () => void;
}

function formatPhone(val: string): string {
  const digits = val.replace(/\D/g, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function Step5Budget({
  budget, name, phone, email, funnelState, onChange, onSubmit,
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!budget) e.budget = "Please select a budget range.";
    if (!name.trim()) e.name = "First name is required.";
    if (!/^\(\d{3}\) \d{3}-\d{4}$/.test(phone)) e.phone = "Enter a valid phone: (XXX) XXX-XXXX";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setSubmitting(true);

    const emailData = {
      county: funnelState.county!,
      town: funnelState.town,
      description: funnelState.description,
      chips: funnelState.chips,
      photo: funnelState.photo,
      address: funnelState.address,
      city: funnelState.city,
      zip: funnelState.zip,
      accessNotes: funnelState.accessNotes,
      budget,
      name,
      phone,
      email,
    };

    try {
      await sendEstimateEmail(emailData);
    } catch {
      // Fallback — open mailto
      window.location.href = buildMailtoFallback(emailData);
      setSubmitting(false);
      return;
    }

    onSubmit();
  }

  const canSubmit = budget && name.trim() && phone.length >= 14;

  return (
    <div>
      <h1
        style={{
          fontSize: "clamp(26px, 6vw, 38px)",
          fontWeight: 900,
          color: "#ffffff",
          marginBottom: "8px",
          letterSpacing: "-0.02em",
        }}
      >
        What are you expecting to pay?
      </h1>
      <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "32px", lineHeight: 1.5 }}>
        Be honest — this helps us give you the most accurate estimate. No commitment required.
      </p>

      {/* Budget cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "28px" }}>
        {BUDGETS.map((b) => {
          const active = budget === b.label;
          return (
            <button
              key={b.label}
              onClick={() => { onChange(b.label, name, phone, email); setErrors((e) => ({ ...e, budget: "" })); }}
              style={{
                width: "100%",
                padding: "16px 20px",
                backgroundColor: active ? "rgba(76,175,80,0.12)" : "#1a2e1a",
                border: active ? "2px solid #4CAF50" : "1.5px solid rgba(76,175,80,0.2)",
                color: "#ffffff",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.15s ease",
                minHeight: "60px",
              }}
            >
              <div>
                <span style={{ fontSize: "17px", fontWeight: 800, color: active ? "#4CAF50" : "#ffffff" }}>
                  {b.label}
                </span>
                <span style={{ display: "block", fontSize: "13px", color: "#6a9a6a", marginTop: "2px" }}>
                  {b.sub}
                </span>
              </div>
              {active && <span style={{ color: "#4CAF50", fontSize: "20px" }}>✓</span>}
            </button>
          );
        })}
        {errors.budget && <p style={{ color: "#EF5350", fontSize: "12px" }}>{errors.budget}</p>}
      </div>

      {/* Contact fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
        <div>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6a9a6a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
            Your First Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => { onChange(budget, e.target.value, phone, email); setErrors((er) => ({ ...er, name: "" })); }}
            placeholder="Arthur"
            autoComplete="given-name"
            style={{
              width: "100%",
              backgroundColor: "#1a2e1a",
              border: `1.5px solid ${errors.name ? "#EF5350" : "rgba(76,175,80,0.3)"}`,
              color: "#ffffff",
              padding: "14px 16px",
              fontSize: "16px",
              borderRadius: "0",
              outline: "none",
            }}
          />
          {errors.name && <p style={{ color: "#EF5350", fontSize: "12px", marginTop: "4px" }}>{errors.name}</p>}
        </div>

        <div>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6a9a6a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
            Best Number to Reach You *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              onChange(budget, name, formatPhone(e.target.value), email);
              setErrors((er) => ({ ...er, phone: "" }));
            }}
            placeholder="(856) 555-0100"
            inputMode="tel"
            autoComplete="tel"
            maxLength={14}
            style={{
              width: "100%",
              backgroundColor: "#1a2e1a",
              border: `1.5px solid ${errors.phone ? "#EF5350" : "rgba(76,175,80,0.3)"}`,
              color: "#ffffff",
              padding: "14px 16px",
              fontSize: "16px",
              borderRadius: "0",
              outline: "none",
            }}
          />
          {errors.phone && <p style={{ color: "#EF5350", fontSize: "12px", marginTop: "4px" }}>{errors.phone}</p>}
        </div>

        <div>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#6a9a6a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
            Email for Your Estimate (optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onChange(budget, name, phone, e.target.value)}
            placeholder="you@email.com"
            autoComplete="email"
            style={{
              width: "100%",
              backgroundColor: "#1a2e1a",
              border: "1.5px solid rgba(76,175,80,0.3)",
              color: "#ffffff",
              padding: "14px 16px",
              fontSize: "16px",
              borderRadius: "0",
              outline: "none",
            }}
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || submitting}
        style={{
          width: "100%",
          padding: "18px",
          backgroundColor: canSubmit && !submitting ? "#4CAF50" : "rgba(76,175,80,0.25)",
          color: canSubmit && !submitting ? "#ffffff" : "#6a9a6a",
          fontWeight: 900,
          fontSize: "16px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          border: "none",
          cursor: canSubmit && !submitting ? "pointer" : "not-allowed",
          minHeight: "56px",
          transition: "background 0.2s ease",
        }}
      >
        {submitting ? "Sending your estimate request..." : "SEND MY ESTIMATE REQUEST →"}
      </button>
    </div>
  );
}
