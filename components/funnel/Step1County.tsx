"use client";

import { COUNTIES, County } from "@/lib/counties";

const TIER_DOT: Record<string, string> = {
  core: "#4CAF50",
  secondary: "#FFA726",
  selective: "#FF7043",
  out_of_range: "#EF5350",
};

const TIER_MSG_COLOR: Record<string, string> = {
  core: "#4CAF50",
  secondary: "#FFA726",
  selective: "#FF7043",
  out_of_range: "#EF5350",
};

interface Props {
  selected: County | null;
  onSelect: (c: County) => void;
  onNext: () => void;
}

export default function Step1County({ selected, onSelect, onNext }: Props) {
  const canContinue = selected && selected.tier !== "out_of_range";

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
        What county are you in?
      </h1>
      <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "32px", lineHeight: 1.5 }}>
        We&apos;ll let you know right away if we serve your area.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "10px",
          marginBottom: "24px",
        }}
      >
        {COUNTIES.map((county) => {
          const isSelected = selected?.name === county.name;
          return (
            <button
              key={county.name}
              onClick={() => onSelect(county)}
              style={{
                backgroundColor: isSelected ? "rgba(76,175,80,0.12)" : "#1a2e1a",
                border: isSelected
                  ? "2px solid #4CAF50"
                  : "1.5px solid rgba(76,175,80,0.2)",
                color: isSelected ? "#ffffff" : "#a5c9a5",
                padding: "16px 12px",
                textAlign: "center",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 700,
                borderRadius: "0",
                transition: "all 0.2s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                minHeight: "64px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: TIER_DOT[county.tier],
                  flexShrink: 0,
                }}
              />
              {county.name}
              {isSelected && (
                <span style={{ color: "#4CAF50", fontSize: "16px", lineHeight: 1 }}>✓</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Status message */}
      {selected && (
        <div
          style={{
            backgroundColor:
              selected.tier === "out_of_range"
                ? "rgba(239,83,80,0.08)"
                : selected.tier === "selective"
                ? "rgba(255,112,67,0.08)"
                : selected.tier === "secondary"
                ? "rgba(255,167,38,0.08)"
                : "rgba(76,175,80,0.08)",
            border: `1px solid ${TIER_MSG_COLOR[selected.tier]}40`,
            padding: "16px",
            marginBottom: "24px",
            lineHeight: 1.6,
          }}
        >
          <span
            style={{
              color: TIER_MSG_COLOR[selected.tier],
              fontSize: "15px",
              fontWeight: 600,
            }}
          >
            {selected.message}
          </span>
        </div>
      )}

      {/* Next button — only for non-blocked counties */}
      {canContinue && (
        <button
          onClick={onNext}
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
      )}

      {/* Blocked — only Go Back message */}
      {selected && selected.tier === "out_of_range" && (
        <button
          onClick={() => onSelect(null as unknown as County)}
          style={{
            width: "100%",
            padding: "16px",
            backgroundColor: "transparent",
            color: "#a5c9a5",
            fontWeight: 700,
            fontSize: "15px",
            border: "1.5px solid rgba(76,175,80,0.2)",
            cursor: "pointer",
            minHeight: "52px",
          }}
        >
          ← Go Back
        </button>
      )}
    </div>
  );
}
