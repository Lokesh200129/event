"use client";

import { CalendarDays, Plus, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import { EventRecord } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SidebarProps {
    records: EventRecord[];
    selectedId: string | null;
    onSelect: (record: EventRecord) => void;
    onNew: () => void;
    collapsed: boolean;
    onToggle: () => void;
}

export function Sidebar({ records, selectedId, onSelect, onNew, collapsed, onToggle }: SidebarProps) {
    return (
        <aside
            className={cn(
                "flex flex-col h-full transition-all duration-300 ease-in-out",
                "bg-[hsl(var(--sidebar))] border-r border-[hsl(var(--sidebar-border))]",
                collapsed ? "w-14" : "w-64"
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-4 border-b border-[hsl(var(--sidebar-border))]">
                {!collapsed && (
                    <div className="flex items-center gap-2">
                        <CalendarDays className="h-5 w-5 text-blue-400 shrink-0" />
                        <span className="text-[hsl(var(--sidebar-foreground))] font-semibold text-sm truncate">
                            Event Concierge
                        </span>
                    </div>
                )}
                {collapsed && <CalendarDays className="h-5 w-5 text-blue-400 mx-auto" />}
                <button
                    onClick={onToggle}
                    className="ml-auto text-[hsl(var(--sidebar-muted))] hover:text-[hsl(var(--sidebar-foreground))] transition-colors p-1 rounded"
                >
                    {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </button>
            </div>

            {/* New Chat Button */}
            <div className="px-2 py-3">
                <button
                    onClick={onNew}
                    className={cn(
                        "w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                        "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--sidebar-accent))]",
                        "border border-[hsl(var(--sidebar-border))]",
                        collapsed && "justify-center px-2"
                    )}
                >
                    <Plus className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>New Search</span>}
                </button>
            </div>

            {/* History List */}
            {!collapsed && (
                <div className="flex-1 overflow-y-auto px-2 space-y-1">
                    {records.length === 0 ? (
                        <p className="text-xs text-[hsl(var(--sidebar-muted))] px-3 py-2">No searches yet</p>
                    ) : (
                        <>
                            <p className="text-xs text-[hsl(var(--sidebar-muted))] px-3 py-1 uppercase tracking-wide font-medium">
                                History
                            </p>
                            {records.map((record) => (
                                <button
                                    key={record.id}
                                    onClick={() => onSelect(record)}
                                    className={cn(
                                        "w-full text-left rounded-lg px-3 py-2.5 text-sm transition-colors group",
                                        selectedId === record.id
                                            ? "bg-[hsl(var(--sidebar-accent))] text-[hsl(var(--sidebar-foreground))]"
                                            : "text-[hsl(var(--sidebar-muted))] hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--sidebar-foreground))]"
                                    )}
                                >
                                    <div className="flex items-start gap-2">
                                        <MessageSquare className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <div className="overflow-hidden">
                                            <p className="truncate text-xs font-medium leading-snug">
                                                {record.proposal.venueName}
                                            </p>
                                            <p className="truncate text-xs opacity-60 mt-0.5">
                                                {record.userInput.length > 40
                                                    ? record.userInput.slice(0, 40) + "…"
                                                    : record.userInput}
                                            </p>
                                            <p className="text-xs opacity-40 mt-0.5">{formatDate(record.createdAt)}</p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </>
                    )}
                </div>
            )}

            {/* Collapsed history icons */}
            {collapsed && (
                <div className="flex-1 overflow-y-auto px-2 space-y-1">
                    {records.map((record) => (
                        <button
                            key={record.id}
                            onClick={() => onSelect(record)}
                            title={record.proposal.venueName}
                            className={cn(
                                "w-full flex justify-center rounded-lg p-2 transition-colors",
                                selectedId === record.id
                                    ? "bg-[hsl(var(--sidebar-accent))] text-[hsl(var(--sidebar-foreground))]"
                                    : "text-[hsl(var(--sidebar-muted))] hover:bg-[hsl(var(--sidebar-accent))]"
                            )}
                        >
                            <MessageSquare className="h-4 w-4" />
                        </button>
                    ))}
                </div>
            )}
        </aside>
    );
}