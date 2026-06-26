export type TravelStyle = "budget" | "balanced" | "luxury";

export interface TripRequest {
  destination: string;
  days: number;
  budget: number;
  currency: string;
  travelers: number;
  interests: string[];
  travelStyle: TravelStyle;
}

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  category: string;
  estimatedCost: number;
  durationHours: number;
  locationName: string;
  location: GeoLocation;
}

export interface DayPlan {
  day: number;
  title: string;
  summary: string;
  activities: Activity[];
}

export interface Hotel {
  name: string;
  description: string;
  pricePerNight: number;
  rating: number;
  amenities: string[];
  area: string;
  location: GeoLocation;
}

export interface BudgetCategory {
  category: string;
  amount: number;
  notes: string;
}

export interface BudgetBreakdown {
  total: number;
  perDay: number;
  categories: BudgetCategory[];
  tips: string[];
}

export interface TripPlan {
  destination: string;
  country: string;
  summary: string;
  bestTimeToVisit: string;
  currency: string;
  center: GeoLocation;
  days: DayPlan[];
  hotels: Hotel[];
  budget: BudgetBreakdown;
}

export const INTEREST_OPTIONS = [
  "Food & Dining",
  "History",
  "Culture",
  "Nature & Outdoors",
  "Adventure",
  "Nightlife",
  "Shopping",
  "Art & Museums",
  "Beaches",
  "Family-friendly",
  "Relaxation",
  "Photography",
] as const;

export const CURRENCY_OPTIONS = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "JPY", symbol: "¥" },
  { code: "INR", symbol: "₹" },
  { code: "AUD", symbol: "A$" },
  { code: "CAD", symbol: "C$" },
  { code: "SGD", symbol: "S$" },
] as const;

export function currencySymbol(code: string): string {
  return CURRENCY_OPTIONS.find((c) => c.code === code)?.symbol ?? "";
}

export function formatMoney(amount: number, currency: string): string {
  const symbol = currencySymbol(currency);
  const rounded = Math.round(amount);
  return `${symbol}${rounded.toLocaleString()}`;
}
