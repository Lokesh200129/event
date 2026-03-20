import { Clock } from "lucide-react";
import { ProposalCard } from "@/components/ProposalCard";
import { EventRecord } from "@/lib/types";

interface HistoryListProps {
  records: EventRecord[];
}

export function HistoryList({ records }: HistoryListProps) {
  if (records.length === 0) return null;

  // Separate latest from rest
  const [latest, ...previous] = records;

  return (
    <div className="space-y-6">
      {/* Latest result */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Your Proposal</h2>
        <ProposalCard record={latest} isLatest />
      </div>

      {/* Previous searches */}
      {previous.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <h2 className="text-sm font-semibold uppercase tracking-wide">Previous Searches</h2>
          </div>
          <div className="space-y-3">
            {previous.map((record) => (
              <ProposalCard key={record.id} record={record} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
