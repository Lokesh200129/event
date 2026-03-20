import { createClient } from "@supabase/supabase-js";
import { EventRecord } from "./types";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const TABLE = "events";

export async function saveRecord(record: EventRecord): Promise<void> {
  const { error } = await supabase.from(TABLE).insert(record);
  if (error) throw new Error(`Supabase insert error: ${error.message}`);
}

export async function getAllRecords(): Promise<EventRecord[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("createdAt", { ascending: false });

  if (error) throw new Error(`Supabase fetch error: ${error.message}`);
  return (data ?? []) as EventRecord[];
}