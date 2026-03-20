import { NextResponse } from "next/server";
import { getAllRecords } from "@/lib/store";

export async function GET() {
  const records = await getAllRecords();
  return NextResponse.json({ success: true, records });
}

