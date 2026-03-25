"use client";

import { useRef } from "react";
import { compressImage } from "@/lib/imageCompress";

const CHIPS = [
  "Furniture", "Appliances", "Yard waste", "Construction debris",
  "Electronics", "General household junk", "Full cleanout", "Other",
];

interface Props {
  description: string;
  chips: string[];
  photo: string | null;
  onChange: (description: string, chips: string[], photo: string | null) => void;
  onNext: () => void;
}

export default function Step3Junk({ description, chips, photo, onChange, onNext }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  function toggleChip(chip: string) {
    const newChips = chips.includes(chip)
      ? chips.filter((c) => c !== chip)
      : [...chips, chip];

    // Add chip text to description if not already there
    let newDesc = description;
    if (!chips.includes(chip) && !description.toLowerCase().includes(chip.toLowerCase())) {
      newDesc = description
        ? `${description}, ${chip.toLowerCase()}`
        : chip.toLowerCase();
    }
    onChange(newDesc, newChips, photo);
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Photo must be under 5MB.");
      return;
    }
    try {
      const compressed = await compressImage(file);
      onChange(description, chips, compressed);
    } catch {
      alert("Failed to process image. Please try a different photo.");
    }
  }

  const canContinue = description.trim().length >= 10 || chips.length > 0;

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
        What needs to go?
      </h1>
      <p style={{ color: "#a5c9a5", fontSize: "16px", marginBottom: "32px", lineHeight: 1.5 }}>
        Tell us what you&apos;ve got. The more detail, the better your estimate.
      </p>

      {/* Textarea */}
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
          Describe your items
        </label>
        <textarea
          value={description}
          onChange={(e) => onChange(e.target.value, chips, photo)}
          placeholder="Example: old couch, broken dresser, pile of yard waste, boxes of misc junk..."
          rows={4}
          style={{
            width: "100%",
            backgroundColor: "#1a2e1a",
            border: "1.5px solid rgba(76,175,80,0.3)",
            color: "#ffffff",
            padding: "14px 16px",
            fontSize: "16px",
            borderRadius: "0",
            outline: "none",
            resize: "vertical",
            lineHeight: 1.6,
            fontFamily: "inherit",
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(76,175,80,0.7)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(76,175,80,0.3)")}
        />
      </div>

      {/* Chips */}
      <div style={{ marginBottom: "28px" }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 700,
            color: "#6a9a6a",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          Or tap to add
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {CHIPS.map((chip) => {
            const active = chips.includes(chip);
            return (
              <button
                key={chip}
                onClick={() => toggleChip(chip)}
                style={{
                  padding: "8px 14px",
                  fontSize: "13px",
                  fontWeight: 700,
                  backgroundColor: active ? "rgba(76,175,80,0.2)" : "#1a2e1a",
                  border: active ? "1.5px solid #4CAF50" : "1.5px solid rgba(76,175,80,0.2)",
                  color: active ? "#4CAF50" : "#a5c9a5",
                  cursor: "pointer",
                  borderRadius: "0",
                  transition: "all 0.15s ease",
                  boxShadow: active ? "0 0 8px rgba(76,175,80,0.2)" : "none",
                }}
              >
                {active ? "✓ " : ""}{chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Photo upload */}
      <div style={{ marginBottom: "28px" }}>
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
          Add a photo (optional)
        </label>
        <p style={{ color: "#6a9a6a", fontSize: "13px", marginBottom: "12px" }}>
          A photo helps us give you a more accurate estimate
        </p>

        {photo ? (
          <div style={{ position: "relative", display: "inline-block" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt="Uploaded junk"
              style={{
                maxWidth: "100%",
                maxHeight: "200px",
                objectFit: "cover",
                border: "1.5px solid rgba(76,175,80,0.4)",
                display: "block",
              }}
            />
            <button
              onClick={() => onChange(description, chips, null)}
              style={{
                position: "absolute",
                top: "6px",
                right: "6px",
                backgroundColor: "#EF5350",
                color: "#ffffff",
                border: "none",
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                fontSize: "14px",
                fontWeight: 900,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ×
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileRef.current?.click()}
            style={{
              border: "2px dashed rgba(76,175,80,0.3)",
              padding: "36px 20px",
              textAlign: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(76,175,80,0.7)";
              (e.currentTarget as HTMLDivElement).style.backgroundColor = "rgba(76,175,80,0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(76,175,80,0.3)";
              (e.currentTarget as HTMLDivElement).style.backgroundColor = "transparent";
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>📷</div>
            <p style={{ color: "#a5c9a5", fontSize: "15px", lineHeight: 1.5 }}>
              Tap to add a photo
            </p>
            <p style={{ color: "#6a9a6a", fontSize: "12px", marginTop: "4px" }}>
              JPEG or PNG · Max 5MB
            </p>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png"
          style={{ display: "none" }}
          onChange={handleFile}
        />
      </div>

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
