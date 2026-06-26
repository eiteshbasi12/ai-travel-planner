"use client";

import { Clock, MapPin, Coins } from "lucide-react";
import { formatMoney, type DayPlan } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  Sightseeing: "bg-sky-100 text-sky-700",
  Food: "bg-amber-100 text-amber-700",
  Culture: "bg-purple-100 text-purple-700",
  Adventure: "bg-emerald-100 text-emerald-700",
  Nature: "bg-green-100 text-green-700",
  Shopping: "bg-pink-100 text-pink-700",
  Nightlife: "bg-indigo-100 text-indigo-700",
  Relaxation: "bg-teal-100 text-teal-700",
  Transport: "bg-slate-100 text-slate-600",
};

function categoryClass(category: string): string {
  return CATEGORY_COLORS[category] ?? "bg-brand-100 text-brand-700";
}

export default function ItineraryView({
  days,
  currency,
}: {
  days: DayPlan[];
  currency: string;
}) {
  return (
    <div className="space-y-8">
      {days.map((day) => {
        const dayCost = day.activities.reduce((sum, a) => sum + (a.estimatedCost || 0), 0);
        return (
          <div key={day.day} className="animate-fade-in-up">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 text-sm font-bold text-white">
                  {day.day}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{day.title}</h3>
                  <p className="text-sm text-slate-500">{day.summary}</p>
                </div>
              </div>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                ~{formatMoney(dayCost, currency)} / person
              </span>
            </div>

            <ol className="relative ml-5 border-l-2 border-dashed border-slate-200">
              {day.activities.map((activity, idx) => (
                <li key={idx} className="relative mb-5 pl-6 last:mb-0">
                  <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand-500" />
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-200 hover:shadow-md">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                        <Clock className="h-3.5 w-3.5" /> {activity.time}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${categoryClass(
                          activity.category
                        )}`}
                      >
                        {activity.category}
                      </span>
                    </div>
                    <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {activity.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {activity.locationName}
                      </span>
                      {activity.durationHours > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {activity.durationHours}h
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        <Coins className="h-3.5 w-3.5" />
                        {activity.estimatedCost > 0
                          ? formatMoney(activity.estimatedCost, currency)
                          : "Free"}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
