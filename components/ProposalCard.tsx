import { MapPin, DollarSign, Users, Lightbulb, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EventRecord } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface ProposalCardProps {
  record: EventRecord;
  isLatest?: boolean;
}

export function ProposalCard({ record, isLatest = false }: ProposalCardProps) {
  const { proposal, userInput, createdAt } = record;

  return (
    <Card className={isLatest ? "border-primary/50 shadow-md" : ""}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary shrink-0" />
            <CardTitle className="text-xl">{proposal.venueName}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {isLatest && (
              <Badge className="text-xs">Latest</Badge>
            )}
            <Badge variant="secondary" className="text-xs">
              {proposal.venueType}
            </Badge>
          </div>
        </div>
        <CardDescription className="italic text-sm line-clamp-2">
          &ldquo;{userInput}&rdquo;
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatItem icon={<MapPin className="h-4 w-4" />} label="Location" value={proposal.location} />
          <StatItem icon={<DollarSign className="h-4 w-4" />} label="Est. Cost" value={proposal.estimatedCost} />
          <StatItem icon={<Users className="h-4 w-4" />} label="Capacity" value={proposal.capacity} />
        </div>

        {/* Why it fits */}
        <div className="rounded-md bg-muted/50 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <Lightbulb className="h-3.5 w-3.5" />
            Why it fits
          </div>
          <p className="text-sm leading-relaxed">{proposal.whyItFits}</p>
        </div>

        {/* Amenities */}
        {proposal.amenities?.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Amenities
            </p>
            <div className="flex flex-wrap gap-1.5">
              {proposal.amenities.map((amenity) => (
                <Badge key={amenity} variant="outline" className="text-xs font-normal">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground">{formatDate(createdAt)}</p>
      </CardContent>
    </Card>
  );
}

function StatItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-muted-foreground mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
