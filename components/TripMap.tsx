"use client";

import "leaflet/dist/leaflet.css";
import { Fragment, useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { DayPlan, Hotel } from "@/lib/types";

const DAY_COLORS = [
  "#1f59eb",
  "#0d9488",
  "#db2777",
  "#7c3aed",
  "#ea580c",
  "#0891b2",
  "#65a30d",
  "#c026d3",
];

const HOTEL_COLOR = "#e11d48";

function pinIcon(label: string, color: string) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin" style="background:${color};width:28px;height:28px;"><span>${label}</span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -26],
  });
}

type Point = [number, number];

function FitBounds({ points }: { points: Point[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView(points[0], 13);
      return;
    }
    map.fitBounds(L.latLngBounds(points), { padding: [48, 48] });
  }, [points, map]);
  return null;
}

export default function TripMap({
  days,
  hotels,
  center,
}: {
  days: DayPlan[];
  hotels: Hotel[];
  center: { lat: number; lng: number };
}) {
  const allPoints = useMemo<Point[]>(() => {
    const pts: Point[] = [];
    days.forEach((d) =>
      d.activities.forEach((a) => {
        if (a.location) pts.push([a.location.lat, a.location.lng]);
      })
    );
    hotels.forEach((h) => {
      if (h.location) pts.push([h.location.lat, h.location.lng]);
    });
    return pts;
  }, [days, hotels]);

  const fallbackCenter: Point = [center?.lat ?? 0, center?.lng ?? 0];

  return (
    <div className="h-[560px] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <MapContainer
        center={fallbackCenter}
        zoom={12}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {days.map((day, dayIdx) => {
          const color = DAY_COLORS[dayIdx % DAY_COLORS.length];
          const linePoints = day.activities
            .filter((a) => a.location)
            .map((a) => [a.location.lat, a.location.lng] as Point);

          return (
            <Fragment key={day.day}>
              {linePoints.length > 1 && (
                <Polyline
                  positions={linePoints}
                  pathOptions={{ color, weight: 3, opacity: 0.5, dashArray: "6 8" }}
                />
              )}
              {day.activities.map((activity, i) =>
                activity.location ? (
                  <Marker
                    key={`${day.day}-${i}`}
                    position={[activity.location.lat, activity.location.lng]}
                    icon={pinIcon(String(day.day), color)}
                  >
                    <Popup>
                      <div className="space-y-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">
                          Day {day.day} · {activity.time}
                        </p>
                        <p className="font-semibold text-slate-900">{activity.title}</p>
                        <p className="text-slate-500">{activity.locationName}</p>
                      </div>
                    </Popup>
                  </Marker>
                ) : null
              )}
            </Fragment>
          );
        })}

        {hotels.map((hotel, i) =>
          hotel.location ? (
            <Marker
              key={`hotel-${i}`}
              position={[hotel.location.lat, hotel.location.lng]}
              icon={pinIcon("H", HOTEL_COLOR)}
            >
              <Popup>
                <div className="space-y-0.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-rose-600">
                    Hotel
                  </p>
                  <p className="font-semibold text-slate-900">{hotel.name}</p>
                  <p className="text-slate-500">{hotel.area}</p>
                </div>
              </Popup>
            </Marker>
          ) : null
        )}

        <FitBounds points={allPoints} />
      </MapContainer>
    </div>
  );
}
