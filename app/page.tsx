"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  CalendarDays,
  Globe2,
  Hotel,
  Map as MapIcon,
  PiggyBank,
  Plane,
  Sparkles,
  Sun,
} from "lucide-react";
import TripForm from "@/components/TripForm";
import ItineraryView from "@/components/ItineraryView";
import BudgetBreakdown from "@/components/BudgetBreakdown";
import HotelSuggestions from "@/components/HotelSuggestions";
import LoadingState from "@/components/LoadingState";
import { formatMoney, type TripPlan, type TripRequest } from "@/lib/types";

const TripMap = dynamic(() => import("@/components/TripMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[560px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm text-slate-400">
      Loading map…
    </div>
  ),
});

type TabId = "itinerary" | "map" | "hotels" | "budget";

const TABS: { id: TabId; label: string; icon: typeof MapIcon }[] = [
  { id: "itinerary", label: "Itinerary", icon: CalendarDays },
  { id: "map", label: "Map", icon: MapIcon },
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "budget", label: "Budget", icon: PiggyBank },
];

const EXAMPLES = ["Tokyo, Japan", "Lisbon, Portugal", "Bali, Indonesia", "Marrakech, Morocco"];

export default function Home() {
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [request, setRequest] = useState<TripRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("itinerary");

  const handleSubmit = async (req: TripRequest) => {
    setLoading(true);
    setError(null);
    setRequest(req);
    setPlan(null);
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setPlan(data as TripPlan);
      setTab("itinerary");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  const nights = request ? Math.max(1, request.days - 1) : 1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50/60 via-slate-50 to-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white">
              <Plane className="h-5 w-5 -rotate-45" />
            </span>
            <div>
              <h1 className="text-base font-bold leading-none text-slate-900">Wanderwise</h1>
              <p className="text-[11px] text-slate-500">AI Travel Planner</p>
            </div>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="mb-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Plan a smarter trip
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Get a budget-optimized itinerary, hotel picks, and a live map in seconds.
              </p>
            </div>
            <TripForm onSubmit={handleSubmit} loading={loading} />
          </aside>

          <section className="min-w-0">
            {error && (
              <div className="mb-5 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                <div>
                  <p className="font-semibold">Couldn&apos;t generate your plan</p>
                  <p className="mt-0.5 text-rose-700">{error}</p>
                </div>
              </div>
            )}

            {loading && <LoadingState destination={request?.destination ?? ""} />}

            {!loading && !plan && !error && (
              <EmptyState onPick={(dest) => handleSubmit({
                destination: dest,
                days: 5,
                budget: 2000,
                currency: "USD",
                travelers: 2,
                interests: ["Food & Dining", "Culture"],
                travelStyle: "balanced",
              })} />
            )}

            {!loading && plan && (
              <div className="animate-fade-in space-y-6">
                <TripOverview plan={plan} requestedBudget={request?.budget ?? plan.budget.total} />

                <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                  {TABS.map((t) => {
                    const Icon = t.icon;
                    const active = tab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                          active
                            ? "bg-brand-600 text-white shadow-sm"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div>
                  {tab === "itinerary" && (
                    <ItineraryView days={plan.days} currency={plan.currency} />
                  )}
                  {tab === "map" && (
                    <TripMap days={plan.days} hotels={plan.hotels} center={plan.center} />
                  )}
                  {tab === "hotels" && (
                    <HotelSuggestions
                      hotels={plan.hotels}
                      currency={plan.currency}
                      nights={nights}
                    />
                  )}
                  {tab === "budget" && (
                    <BudgetBreakdown
                      budget={plan.budget}
                      currency={plan.currency}
                      requestedBudget={request?.budget ?? plan.budget.total}
                    />
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        Wanderwise · AI-generated estimates — verify prices and availability before booking.
      </footer>
    </div>
  );
}

function TripOverview({
  plan,
  requestedBudget,
}: {
  plan: TripPlan;
  requestedBudget: number;
}) {
  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-6 text-white shadow-lg sm:p-8">
      <div className="flex items-center gap-2 text-brand-100">
        <Globe2 className="h-4 w-4" />
        <span className="text-sm font-medium">{plan.country}</span>
      </div>
      <h2 className="mt-1 text-3xl font-bold tracking-tight">{plan.destination}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-50/90">{plan.summary}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat icon={CalendarDays} label="Duration" value={`${plan.days.length} days`} />
        <Stat
          icon={PiggyBank}
          label="Budget"
          value={formatMoney(requestedBudget, plan.currency)}
        />
        <Stat icon={Hotel} label="Hotel picks" value={`${plan.hotels.length} options`} />
        <Stat icon={Sun} label="Best time" value={plan.bestTimeToVisit} />
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
      <Icon className="h-4 w-4 text-brand-100" />
      <p className="mt-1.5 text-[11px] uppercase tracking-wide text-brand-100/80">{label}</p>
      <p className="truncate text-sm font-semibold" title={value}>
        {value}
      </p>
    </div>
  );
}

function EmptyState({ onPick }: { onPick: (dest: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
        <MapIcon className="h-8 w-8" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">Your trip plan appears here</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Fill in the form, or try a popular destination to see a full itinerary, hotels, map,
        and budget instantly.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {EXAMPLES.map((dest) => (
          <button
            key={dest}
            onClick={() => onPick(dest)}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          >
            {dest}
          </button>
        ))}
      </div>
    </div>
  );
}
