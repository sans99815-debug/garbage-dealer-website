"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/layout/Logo";
import Step1County from "./Step1County";
import Step2Town from "./Step2Town";
import Step3Junk from "./Step3Junk";
import Step4Address from "./Step4Address";
import Step5Budget from "./Step5Budget";
import type { County } from "@/lib/counties";

export interface FunnelState {
  county: County | null;
  town: string;
  description: string;
  chips: string[];
  photo: string | null;
  address: string;
  city: string;
  zip: string;
  accessNotes: string;
  budget: string;
  name: string;
  phone: string;
  email: string;
}

const TOTAL_STEPS = 5;

export default function FunnelShell() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<FunnelState>({
    county: null,
    town: "",
    description: "",
    chips: [],
    photo: null,
    address: "",
    city: "",
    zip: "",
    accessNotes: "",
    budget: "",
    name: "",
    phone: "",
    email: "",
  });

  function update(partial: Partial<FunnelState>) {
    setState((s) => ({ ...s, ...partial }));
  }

  function goNext() {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
  }

  function goBack() {
    if (step > 1) setStep((s) => s - 1);
  }

  async function handleSubmit() {
    router.push("/estimate/confirmation?data=" + encodeURIComponent(JSON.stringify({
      county: state.county?.name,
      town: state.town,
      address: state.address,
      city: state.city,
      zip: state.zip,
      budget: state.budget,
      name: state.name,
      phone: state.phone,
    })));
  }

  const stepLabels = ["County", "Town", "Junk", "Address", "Contact"];

  return (
    <div style={{ backgroundColor: "#0d1a0d", minHeight: "100vh" }}>
      {/* Header */}
      <div
        style={{
          backgroundColor: "#0d1a0d",
          borderBottom: "1px solid rgba(76,175,80,0.15)",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Logo size="sm" />
      </div>

      {/* Progress bar */}
      <div style={{ backgroundColor: "#121f12", padding: "16px 20px" }}>
        <div
          style={{
            maxWidth: "560px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span style={{ color: "#6a9a6a", fontSize: "12px", fontFamily: "monospace" }}>
              Step {step} of {TOTAL_STEPS}
            </span>
            <span style={{ color: "#4CAF50", fontSize: "12px", fontWeight: 700, fontFamily: "monospace" }}>
              {stepLabels[step - 1]}
            </span>
          </div>
          <div
            style={{
              height: "4px",
              backgroundColor: "rgba(76,175,80,0.15)",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                backgroundColor: "#4CAF50",
                borderRadius: "2px",
                width: `${(step / TOTAL_STEPS) * 100}%`,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>
      </div>

      {/* Step content */}
      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          padding: "32px 20px 120px",
        }}
      >
        {step === 1 && (
          <Step1County
            selected={state.county}
            onSelect={(c) => update({ county: c, town: "" })}
            onNext={goNext}
          />
        )}
        {step === 2 && (
          <Step2Town
            county={state.county!}
            selected={state.town}
            onSelect={(t) => update({ town: t, city: t.replace(" (Sewell)", "") })}
            onNext={goNext}
          />
        )}
        {step === 3 && (
          <Step3Junk
            description={state.description}
            chips={state.chips}
            photo={state.photo}
            onChange={(d, c, p) => update({ description: d, chips: c, photo: p })}
            onNext={goNext}
          />
        )}
        {step === 4 && (
          <Step4Address
            address={state.address}
            city={state.city}
            zip={state.zip}
            accessNotes={state.accessNotes}
            onChange={(a, ci, z, n) => update({ address: a, city: ci, zip: z, accessNotes: n })}
            onNext={goNext}
          />
        )}
        {step === 5 && (
          <Step5Budget
            budget={state.budget}
            name={state.name}
            phone={state.phone}
            email={state.email}
            funnelState={state}
            onChange={(b, n, ph, em) => update({ budget: b, name: n, phone: ph, email: em })}
            onSubmit={handleSubmit}
          />
        )}
      </div>

      {/* Sticky bottom nav — back button on steps 2-5 */}
      {step > 1 && step < 5 && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "#121f12",
            borderTop: "1px solid rgba(76,175,80,0.15)",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "flex-start",
            zIndex: 50,
          }}
        >
          <button
            onClick={goBack}
            style={{
              background: "none",
              border: "1px solid rgba(76,175,80,0.3)",
              color: "#a5c9a5",
              fontSize: "14px",
              fontWeight: 600,
              padding: "10px 20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
