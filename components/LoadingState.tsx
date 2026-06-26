"use client";

import { useEffect, useState } from "react";
import { Compass, Hotel, MapPin, PiggyBank, Plane } from "lucide-react";

const STEPS = [
  { icon: Compass, label: "Scouting the best spots…" },
  { icon: MapPin, label: "Mapping a smart daily route…" },
  { icon: Hotel, label: "Comparing hotels for your style…" },
  { icon: PiggyBank, label: "Optimizing your budget…" },
  { icon: Plane, label: "Finalizing your itinerary…" },
];

export default function LoadingState({ destination }: { destination: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const Icon = STEPS[step].icon;

  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-200 opacity-60" />
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-brand-700" />
        <Icon className="relative h-9 w-9 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">
        Planning your trip to {destination || "your destination"}
      </h3>
      <p key={step} className="mt-2 animate-fade-in text-sm text-slate-500">
        {STEPS[step].label}
      </p>
      <div className="mt-6 flex gap-2">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === step ? "w-8 bg-brand-600" : "w-2 bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
