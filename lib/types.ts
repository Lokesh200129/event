export interface VenueProposal {
  venueName: string;
  location: string;
  estimatedCost: string;
  whyItFits: string;
  capacity: string;
  amenities: string[];
  venueType: string;
}

export interface EventRecord {
  id: string;
  userInput: string;
  proposal: VenueProposal;
  createdAt: string;
}

export interface PlanEventRequest {
  description: string;
}

export interface PlanEventResponse {
  success: boolean;
  record?: EventRecord;
  error?: string;
}
