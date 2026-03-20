// "use client";

// import { useEffect, useState, useCallback } from "react";
// import { CalendarDays } from "lucide-react";
// import { EventForm } from "@/components/EventForm";
// import { HistoryList } from "@/components/HistoryList";
// import { LoadingCard } from "@/components/LoadingCard";
// import { ErrorMessage } from "@/components/ErrorMessage";
// import { EventRecord, PlanEventResponse } from "@/lib/types";

// export default function HomePage() {
//   const [records, setRecords] = useState<EventRecord[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isFetchingHistory, setIsFetchingHistory] = useState(true);

//   const fetchHistory = useCallback(async () => {
//     try {
//       const res = await fetch("/api/history");
//       const data = await res.json();
//       if (data.success) setRecords(Array.isArray(data.records) ? data.records : []);
//     } catch {
//       // silent
//     } finally {
//       setIsFetchingHistory(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchHistory();
//   }, [fetchHistory]);

//   const handleSubmit = async (description: string) => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const res = await fetch("/api/plan", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ description }),
//       });

//       const data: PlanEventResponse = await res.json();

//       if (!data.success || !data.record) {
//         setError(data.error ?? "Something went wrong. Please try again.");
//         return;
//       }

//       setRecords((prev) => [data.record!, ...(Array.isArray(prev) ? prev : [])]);
//     } catch {
//       setError("Network error — please check your connection and try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <main className="max-w-2xl mx-auto px-4 py-12 space-y-10">
//       <header className="space-y-2">
//         <div className="flex items-center gap-2">
//           <CalendarDays className="h-7 w-7 text-primary" />
//           <h1 className="text-2xl font-bold tracking-tight">AI Event Concierge</h1>
//         </div>
//         <p className="text-muted-foreground">
//           Describe your corporate offsite in plain English and get an AI-curated venue proposal instantly.
//         </p>
//       </header>

//       <section className="rounded-xl border bg-card shadow-sm p-6 space-y-4">
//         <h2 className="font-semibold text-base">Plan Your Event</h2>
//         <EventForm onSubmit={handleSubmit} isLoading={isLoading} />
//       </section>

//       {error && <ErrorMessage message={error} />}

//       {isLoading && (
//         <div className="space-y-3">
//           <p className="text-sm text-muted-foreground animate-pulse font-medium">
//             ✨ AI is crafting your venue proposal…
//           </p>
//           <LoadingCard />
//         </div>
//       )}

//       {!isFetchingHistory && !isLoading && records.length > 0 && (
//         <HistoryList records={records} />
//       )}

//       {!isFetchingHistory && !isLoading && records.length === 0 && (
//         <div className="text-center py-16 text-muted-foreground space-y-2">
//           <CalendarDays className="h-10 w-10 mx-auto opacity-20" />
//           <p className="text-sm">Your venue proposals will appear here.</p>
//         </div>
//       )}
//     </main>
//   );
// }
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { CalendarDays, Sparkles } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { LoadingCard } from "@/components/LoadingCard";
import { EventRecord, PlanEventResponse } from "@/lib/types";

export default function HomePage() {
  const [records, setRecords] = useState<EventRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<EventRecord | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch("/api/history");
      const data = await res.json();
      if (data.success && Array.isArray(data.records)) {
        setRecords(data.records);
        if (data.records.length > 0) setSelectedRecord(data.records[0]);
      }
    } catch {}
  }, []);

  useEffect(() => { fetchHistory(); }, [fetchHistory]);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedRecord, isLoading]);

  const handleSubmit = async (description: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      const data: PlanEventResponse = await res.json();

      if (!data.success || !data.record) {
        setError(data.error ?? "Something went wrong.");
        return;
      }

      setRecords((prev) => [data.record!, ...(Array.isArray(prev) ? prev : [])]);
      setSelectedRecord(data.record!);
    } catch {
      setError("Network error — please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNew = () => {
    setSelectedRecord(null);
    setError(null);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        records={records}
        selectedId={selectedRecord?.id ?? null}
        onSelect={setSelectedRecord}
        onNew={handleNew}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      {/* Main chat area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <header className="border-b px-6 py-3 flex items-center gap-2 bg-background shrink-0">
          <CalendarDays className="h-5 w-5 text-blue-600" />
          <h1 className="font-semibold text-sm">AI Event Concierge</h1>
          {selectedRecord && (
            <>
              <span className="text-muted-foreground text-sm">/</span>
              <span className="text-sm text-muted-foreground truncate max-w-xs">
                {selectedRecord.proposal.venueName}
              </span>
            </>
          )}
        </header>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="max-w-3xl mx-auto">
            {/* Empty state */}
            {!selectedRecord && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">AI Event Concierge</h2>
                  <p className="text-muted-foreground text-sm mt-1 max-w-sm">
                    Describe your corporate offsite and get an AI-curated venue proposal instantly.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  {[
                    "10-person leadership retreat, mountains, 3 days, $4k",
                    "Team building for 25 engineers near NYC, 1 day, $3k",
                    "Executive offsite, beach, 2 nights, 8 people, $6k",
                  ].map((ex) => (
                    <button
                      key={ex}
                      onClick={() => handleSubmit(ex)}
                      className="text-xs px-3 py-2 rounded-full border hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Selected chat */}
            {selectedRecord && !isLoading && (
              <ChatMessage record={selectedRecord} />
            )}

            {/* Loading */}
            {isLoading && (
              <div className="space-y-4 py-4">
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white text-sm px-4 py-3 rounded-2xl rounded-tr-sm max-w-[80%] opacity-60">
                    Searching for the perfect venue…
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                    <span className="text-white text-xs animate-pulse">AI</span>
                  </div>
                  <div className="flex-1 max-w-[85%]">
                    <LoadingCard />
                  </div>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="flex gap-3 py-2">
                <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <span className="text-red-600 text-xs">!</span>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        {/* Chat input */}
        <ChatInput onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}