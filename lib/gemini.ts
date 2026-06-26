import { SchemaType, type ResponseSchema } from "@google/generative-ai";
import type { TripRequest } from "./types";

/**
 * Structured-output schema enforced by Gemini so we always receive a
 * predictable TripPlan JSON shape that maps 1:1 onto our TypeScript types.
 */
export const tripPlanSchema: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    destination: { type: SchemaType.STRING, description: "City/region name" },
    country: { type: SchemaType.STRING },
    summary: {
      type: SchemaType.STRING,
      description: "2-3 sentence overview of the trip vibe and highlights",
    },
    bestTimeToVisit: { type: SchemaType.STRING },
    currency: { type: SchemaType.STRING, description: "ISO currency code" },
    center: {
      type: SchemaType.OBJECT,
      description: "Geographic center of the destination for map centering",
      properties: {
        lat: { type: SchemaType.NUMBER },
        lng: { type: SchemaType.NUMBER },
      },
      required: ["lat", "lng"],
    },
    days: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          day: { type: SchemaType.NUMBER },
          title: { type: SchemaType.STRING },
          summary: { type: SchemaType.STRING },
          activities: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                time: { type: SchemaType.STRING, description: "e.g. 09:00 AM" },
                title: { type: SchemaType.STRING },
                description: { type: SchemaType.STRING },
                category: {
                  type: SchemaType.STRING,
                  description:
                    "One of: Sightseeing, Food, Culture, Adventure, Nature, Shopping, Nightlife, Relaxation, Transport",
                },
                estimatedCost: {
                  type: SchemaType.NUMBER,
                  description: "Per-person cost in the trip currency",
                },
                durationHours: { type: SchemaType.NUMBER },
                locationName: { type: SchemaType.STRING },
                location: {
                  type: SchemaType.OBJECT,
                  properties: {
                    lat: { type: SchemaType.NUMBER },
                    lng: { type: SchemaType.NUMBER },
                  },
                  required: ["lat", "lng"],
                },
              },
              required: [
                "time",
                "title",
                "description",
                "category",
                "estimatedCost",
                "durationHours",
                "locationName",
                "location",
              ],
            },
          },
        },
        required: ["day", "title", "summary", "activities"],
      },
    },
    hotels: {
      type: SchemaType.ARRAY,
      description: "3-5 real hotel options across different price points",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          name: { type: SchemaType.STRING },
          description: { type: SchemaType.STRING },
          pricePerNight: { type: SchemaType.NUMBER },
          rating: { type: SchemaType.NUMBER, description: "0-5 stars" },
          amenities: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
          area: { type: SchemaType.STRING, description: "Neighborhood/district" },
          location: {
            type: SchemaType.OBJECT,
            properties: {
              lat: { type: SchemaType.NUMBER },
              lng: { type: SchemaType.NUMBER },
            },
            required: ["lat", "lng"],
          },
        },
        required: [
          "name",
          "description",
          "pricePerNight",
          "rating",
          "amenities",
          "area",
          "location",
        ],
      },
    },
    budget: {
      type: SchemaType.OBJECT,
      properties: {
        total: { type: SchemaType.NUMBER },
        perDay: { type: SchemaType.NUMBER },
        categories: {
          type: SchemaType.ARRAY,
          description:
            "Breakdown by category (Accommodation, Food, Activities, Transport, Shopping, Misc). Amounts should sum to ~total.",
          items: {
            type: SchemaType.OBJECT,
            properties: {
              category: { type: SchemaType.STRING },
              amount: { type: SchemaType.NUMBER },
              notes: { type: SchemaType.STRING },
            },
            required: ["category", "amount", "notes"],
          },
        },
        tips: {
          type: SchemaType.ARRAY,
          description: "Actionable money-saving tips tailored to the destination",
          items: { type: SchemaType.STRING },
        },
      },
      required: ["total", "perDay", "categories", "tips"],
    },
  },
  required: [
    "destination",
    "country",
    "summary",
    "bestTimeToVisit",
    "currency",
    "center",
    "days",
    "hotels",
    "budget",
  ],
};

export function buildPrompt(req: TripRequest): string {
  const interests =
    req.interests.length > 0 ? req.interests.join(", ") : "general sightseeing";

  return `You are an expert travel planner and local guide. Create a detailed, realistic, and
budget-optimized travel plan based on the request below.

TRIP REQUEST
- Destination: ${req.destination}
- Duration: ${req.days} day(s)
- Total budget: ${req.budget} ${req.currency} for the WHOLE trip (for ${req.travelers} traveler(s))
- Travelers: ${req.travelers}
- Interests: ${interests}
- Travel style: ${req.travelStyle}

STRICT REQUIREMENTS
1. Budget optimization: Keep the sum of all estimated activity costs + hotel costs +
   transport + food within the total budget of ${req.budget} ${req.currency}. The budget
   breakdown category amounts MUST sum to approximately the total budget (±5%).
   Optimize choices to maximize value for the "${req.travelStyle}" travel style.
2. Coordinates: Provide ACCURATE real-world latitude/longitude for every activity and
   hotel. Use real, well-known places — never invent coordinates. Set "center" to the
   geographic center of ${req.destination}.
3. Itinerary: Produce exactly ${req.days} day(s). Each day must have 3-5 activities with
   realistic times, durations, and a logical geographic flow to minimize backtracking.
4. Hotels: Suggest 3-5 REAL, well-reviewed hotels that fit the budget and travel style,
   spread across price points, with realistic nightly prices in ${req.currency}.
5. Tailor everything to the stated interests (${interests}).
6. Use ${req.currency} for every monetary value. All costs are realistic current estimates.

Return ONLY the structured JSON object that conforms to the provided schema.`;
}
