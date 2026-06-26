"use client";

import { Star, MapPin, BedDouble } from "lucide-react";
import { formatMoney, type Hotel } from "@/lib/types";

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < full ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }`}
        />
      ))}
      <span className="ml-1 text-xs font-medium text-slate-500">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function HotelSuggestions({
  hotels,
  currency,
  nights,
}: {
  hotels: Hotel[];
  currency: string;
  nights: number;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel, idx) => (
        <div
          key={idx}
          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="font-semibold leading-tight text-slate-900">{hotel.name}</h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <BedDouble className="h-4 w-4" />
            </span>
          </div>

          <Stars rating={hotel.rating} />

          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" /> {hotel.area}
          </p>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {hotel.description}
          </p>

          {hotel.amenities?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hotel.amenities.slice(0, 4).map((a) => (
                <span
                  key={a}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {a}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
            <div>
              <span className="text-lg font-bold text-slate-900">
                {formatMoney(hotel.pricePerNight, currency)}
              </span>
              <span className="text-xs text-slate-500"> / night</span>
            </div>
            {nights > 0 && (
              <span className="text-xs text-slate-500">
                ~{formatMoney(hotel.pricePerNight * nights, currency)} total
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
