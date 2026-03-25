"use client";

import { useState } from "react";

interface Props {
  address: string;
  city: string;
  zip: string;
  accessNotes: string;
  onChange: (address: string, city: string, zip: string, notes: string) => void;
  onNext: () => void;
}

const inputStyle = (hasError?: boolean): React.CSSProperties => ({
  width: "100%",
  backgroundColor: "#1a2e1a",
  border: `1.5px solid ${hasError ? "#EF5350" : "rgba(76,175,80,0.3)"}`,
  color: "#ffffff",
  padding: "14px 16px",
  fontSize: "16px",
  borderRadius: "0",
  outline: "none",
  fontFamily: "inherit",
});

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 700,
  color: "#6a9a6a",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  marginBottom: "8px",
};

export default function Step4Address({ address, city, zip, accessNotes, onChange, onNext }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!address.trim()) e.address = "Street address is required.";
    if (!zip.trim() || !/^\d{5}$/.test(zip.trim())) e.zip = "Enter a valid 5-digit zip code.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (validate()) onNext();
  }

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
        Where&apos;s the pickup?
      </h1>
      <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "32px", lineHeight: 1.5 }}>
        We&apos;ll never share your address. It&apos;s only used to confirm we can reach you.
      </p>

      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>Street Address *</label>
        <input
          type="text"
          value={address}
          onChange={(e) => onChange(e.target.value, city, zip, accessNotes)}
          placeholder="123 Main St"
          autoComplete="street-address"
          style={inputStyle(!!errors.address)}
        />
        {errors.address && (
          <p style={{ color: "#EF5350", fontSize: "12px", marginTop: "4px" }}>{errors.address}</p>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 80px", gap: "12px", marginBottom: "20px" }}>
        <div>
          <label style={labelStyle}>City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => onChange(address, e.target.value, zip, accessNotes)}
            placeholder="Sewell"
            style={inputStyle()}
          />
        </div>
        <div style={{ width: "60px" }}>
          <label style={labelStyle}>State</label>
          <input
            type="text"
            value="NJ"
            disabled
            style={{ ...inputStyle(), opacity: 0.5, cursor: "not-allowed", width: "60px" }}
          />
        </div>
        <div>
          <label style={labelStyle}>Zip *</label>
          <input
            type="text"
            value={zip}
            onChange={(e) => onChange(address, city, e.target.value.replace(/\D/g, "").slice(0, 5), accessNotes)}
            placeholder="08080"
            inputMode="numeric"
            maxLength={5}
            style={inputStyle(!!errors.zip)}
          />
          {errors.zip && (
            <p style={{ color: "#EF5350", fontSize: "11px", marginTop: "4px" }}>{errors.zip}</p>
          )}
        </div>
      </div>

      <div style={{ marginBottom: "28px" }}>
        <label style={labelStyle}>Access Notes (optional)</label>
        <textarea
          value={accessNotes}
          onChange={(e) => onChange(address, city, zip, e.target.value)}
          placeholder="Gate code, apartment #, long driveway, etc."
          rows={3}
          style={{ ...inputStyle(), resize: "vertical", lineHeight: 1.6 }}
        />
      </div>

      <button
        onClick={handleNext}
        style={{
          width: "100%",
          padding: "16px",
          backgroundColor: "#4CAF50",
          color: "#ffffff",
          fontWeight: 800,
          fontSize: "16px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          border: "none",
          cursor: "pointer",
          minHeight: "52px",
          transition: "background 0.2s ease",
        }}
      >
        Continue →
      </button>
    </div>
  );
}
