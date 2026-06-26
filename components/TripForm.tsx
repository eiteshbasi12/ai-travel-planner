"use client";

import { useState } from "react";
import { MapPin, Calendar, Wallet, Users, Sparkles, Loader2 } from "lucide-react";
import {
  CURRENCY_OPTIONS,
  INTEREST_OPTIONS,
  type TravelStyle,
  type TripRequest,
} from "@/lib/types";

interface TripFormProps {
  onSubmit: (req: TripRequest) => void;
  loading: boolean;
}

const TRAVEL_STYLES: { value: TravelStyle; label: string; hint: string }[] = [
  { value: "budget", label: "Budget", hint: "Maximize value" },
  { value: "balanced", label: "Balanced", hint: "Comfort + value" },
  { value: "luxury", label: "Luxury", hint: "Premium picks" },
];

export default function TripForm({ onSubmit, loading }: TripFormProps) {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState(2000);
  const [currency, setCurrency] = useState("USD");
  const [travelers, setTravelers] = useState(2);
  const [interests, setInterests] = useState<string[]>(["Food & Dining", "Culture"]);
  const [travelStyle, setTravelStyle] = useState<TravelStyle>("balanced");

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    onSubmit({ destination, days, budget, currency, travelers, interests, travelStyle });
  };

  const labelClass = "flex items-center gap-2 text-sm font-medium text-slate-700";
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5">
        <div>
          <label htmlFor="destination" className={labelClass}>
            <MapPin className="h-4 w-4 text-brand-600" /> Where do you want to go?
          </label>
          <input
            id="destination"
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Kyoto, Japan"
            className={`${inputClass} mt-1.5`}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="days" className={labelClass}>
              <Calendar className="h-4 w-4 text-brand-600" /> Trip length
            </label>
            <div className="mt-1.5 flex items-center gap-3">
              <input
                id="days"
                type="range"
                min={1}
                max={21}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-brand-600"
              />
              <span className="w-20 shrink-0 rounded-lg bg-brand-50 px-2 py-1 text-center text-sm font-semibold text-brand-700">
                {days} {days === 1 ? "day" : "days"}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="travelers" className={labelClass}>
              <Users className="h-4 w-4 text-brand-600" /> Travelers
            </label>
            <input
              id="travelers"
              type="number"
              min={1}
              max={20}
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
              className={`${inputClass} mt-1.5`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            <Wallet className="h-4 w-4 text-brand-600" /> Total budget
          </label>
          <div className="mt-1.5 flex gap-2">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={`${inputClass} w-28 shrink-0`}
            >
              {CURRENCY_OPTIONS.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.symbol} {c.code}
                </option>
              ))}
            </select>
            <input
              id="budget"
              type="number"
              min={1}
              step={50}
              required
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <span className={labelClass}>
            <Sparkles className="h-4 w-4 text-brand-600" /> Interests
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50"
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className={labelClass}>Travel style</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TRAVEL_STYLES.map((style) => {
              const active = travelStyle === style.value;
              return (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => setTravelStyle(style.value)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition ${
                    active
                      ? "border-brand-600 bg-brand-50 ring-1 ring-brand-200"
                      : "border-slate-200 bg-white hover:border-brand-300"
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-800">
                    {style.label}
                  </span>
                  <span className="block text-xs text-slate-500">{style.hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition hover:from-brand-700 hover:to-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Planning…
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" /> Generate my trip plan
            </>
          )}
        </button>
      </div>
    </form>
  );
}
