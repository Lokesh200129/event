"use client";

import { MapPin, DollarSign, Users, Lightbulb, Building2, Bot, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EventRecord } from "@/lib/types";

interface ChatMessageProps {
    record: EventRecord;
}

export function ChatMessage({ record }: ChatMessageProps) {
    const { proposal, userInput } = record;

    return (
        <div className="space-y-6 py-4">
            {/* User message */}
            <div className="flex gap-3 justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-blue-600 text-white px-4 py-3 text-sm leading-relaxed">
                    {userInput}
                </div>
                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-4 w-4 text-gray-600" />
                </div>
            </div>

            {/* AI response */}
            <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="max-w-[85%] space-y-3">
                    {/* Venue header */}
                    <div className="rounded-2xl rounded-tl-sm border bg-card shadow-sm overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-4 border-b">
                            <div className="flex items-center gap-2 flex-wrap">
                                <Building2 className="h-5 w-5 text-blue-600 shrink-0" />
                                <h3 className="font-bold text-lg text-gray-900">{proposal.venueName}</h3>
                                <Badge variant="secondary" className="text-xs">{proposal.venueType}</Badge>
                            </div>
                        </div>

                        <div className="px-5 py-4 space-y-4">
                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3">
                                <StatItem icon={<MapPin className="h-4 w-4 text-blue-500" />} label="Location" value={proposal.location} />
                                <StatItem icon={<DollarSign className="h-4 w-4 text-green-500" />} label="Est. Cost" value={proposal.estimatedCost} />
                                <StatItem icon={<Users className="h-4 w-4 text-purple-500" />} label="Capacity" value={proposal.capacity} />
                            </div>

                            {/* Why it fits */}
                            <div className="rounded-xl bg-amber-50 border border-amber-100 p-3 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 uppercase tracking-wide">
                                    <Lightbulb className="h-3.5 w-3.5" />
                                    Why it fits
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">{proposal.whyItFits}</p>
                            </div>

                            {/* Amenities */}
                            {proposal.amenities?.length > 0 && (
                                <div className="space-y-2">
                                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Amenities</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {proposal.amenities.map((a) => (
                                            <Badge key={a} variant="outline" className="text-xs font-normal">{a}</Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="flex items-start gap-2">
            <span className="mt-0.5 shrink-0">{icon}</span>
            <div>
                <p className="text-xs text-muted-foreground font-medium">{label}</p>
                <p className="text-sm font-semibold">{value}</p>
            </div>
        </div>
    );
}