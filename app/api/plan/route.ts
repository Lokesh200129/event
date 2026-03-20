import { NextRequest, NextResponse } from "next/server";
import { generateVenueProposal } from "@/lib/llm";
import { saveRecord } from "@/lib/store";
import { EventRecord, PlanEventResponse } from "@/lib/types";
import { randomUUID } from "crypto";

export async function POST(req: NextRequest): Promise<NextResponse<PlanEventResponse>> {
  try {
    const { description } = await req.json();

    if (!description || typeof description !== "string" || description.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: "Please provide a more detailed event description." },
        { status: 400 }
      );
    }
    console.log(1);

    const proposal = await generateVenueProposal(description.trim());

    console.log(proposal);
    const record: EventRecord = {
      id: randomUUID(),
      userInput: description.trim(),
      proposal,
      createdAt: new Date().toISOString(),
    };

    await saveRecord(record);

    return NextResponse.json({ success: true, record });
  } catch (error) {
    console.error("[/api/plan] Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate proposal. Please try again." },
      { status: 500 }
    );
  }
}
