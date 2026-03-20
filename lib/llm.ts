import Groq from "groq-sdk";
import { VenueProposal } from "./types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are an expert corporate event planner and venue specialist.
When given a natural language description of a corporate event, suggest a specific venue.
Tailor the suggestion closely to the user's budget, headcount, and location hints.
Respond ONLY with a valid JSON object matching this exact shape, no markdown, no extra text:
{
  "venueName": string,
  "location": string,
  "estimatedCost": string,
  "whyItFits": string,
  "capacity": string,
  "amenities": string[],
  "venueType": string
}`;

export async function generateVenueProposal(
  userDescription: string
): Promise<VenueProposal> {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userDescription },
    ],
  });

  const raw = response.choices[0].message.content ?? "{}";
  const proposal: VenueProposal = JSON.parse(raw);
  return proposal;
}