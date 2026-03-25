"use client";

import { useState } from "react";
import type { County } from "@/lib/counties";

interface Props {
  county: County;
  selected: string;
  onSelect: (town: string) => void;
  onNext: () => void;
}

export default function Step2Town({ county, selected, onSelect, onNext }: Props) {
  const [showCustom, setShowCustom] = useState(false);
  const [customTown, setCustomTown] = useState("");

  const towns = county?.towns ?? [];

  function handleSelect(val: string) {
    if (val === "My town isn't listed") {
      setShowCustom(true);
      onSelect("");
    } else {
      setShowCustom(false);
      onSelect(val);
    }
  }

  const canContinue = showCustom ? customTown.trim().length > 0 : selected.length > 0;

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
        What town are you in?
      </h1>
      <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "32px" }}>
        Select your town or type it in.
      </p>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            fontSize: "12px",
            fontWeight: 700,
            color: "#6a9a6a",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          Town / Municipality
        </label>
        <select
          value={selected}
          onChange={(e) => handleSelect(e.target.value)}
          style={{
            width: "100%",
            backgroundColor: "#1a2e1a",
            border: "1.5px solid rgba(76,175,80,0.3)",
            color: selected ? "#ffffff" : "#6a9a6a",
            padding: "14px 16px",
            fontSize: "16px",
            borderRadius: "0",
            outline: "none",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236a9a6a' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 14px center",
            paddingRight: "40px",
          }}
        >
          <option value="">— Select a town —</option>
          {towns.filter((t) => t !== "Other").map((town) => (
            <option key={town} value={town}>
              {town}
            </option>
          ))}
          <option value="My town isn't listed">My town isn&apos;t listed</option>
        </select>
      </div>

      {showCustom && (
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 700,
              color: "#6a9a6a",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Enter Your Town
          </label>
          <input
            type="text"
            value={customTown}
            onChange={(e) => {
              setCustomTown(e.target.value);
              onSelect(e.target.value);
            }}
            placeholder="e.g. Mullica Hill"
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
            autoFocus
          />
        </div>
      )}

      <button
        onClick={onNext}
        disabled={!canContinue}
        style={{
          width: "100%",
          padding: "16px",
          backgroundColor: canContinue ? "#4CAF50" : "rgba(76,175,80,0.2)",
          color: canContinue ? "#ffffff" : "#6a9a6a",
          fontWeight: 800,
          fontSize: "16px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          border: "none",
          cursor: canContinue ? "pointer" : "not-allowed",
          minHeight: "52px",
          transition: "background 0.2s ease",
        }}
      >
        Continue →
      </button>
    </div>
  );
}
