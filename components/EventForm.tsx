"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface EventFormProps {
  onSubmit: (description: string) => Promise<void>;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  "A 10-person leadership retreat in the mountains for 3 days with a $4k budget",
  "Team building for 25 engineers near San Francisco, 1 day, budget $5,000",
  "Executive offsite for 8 people in a beach setting, 2 nights, $6k budget",
];

export function EventForm({ onSubmit, isLoading }: EventFormProps) {
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || isLoading) return;
    await onSubmit(description);
  };

  const handleExample = (prompt: string) => {
    setDescription(prompt);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your event... e.g. 'A 15-person leadership offsite in Napa Valley for 2 days with a $8k budget, focus on strategy sessions and team bonding'"
          className="min-h-[120px] resize-none text-base"
          disabled={isLoading}
        />
        <Button
          type="submit"
          disabled={isLoading || description.trim().length < 10}
          className="w-full h-11 text-base font-medium"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              AI is planning your event…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Find My Perfect Venue
            </>
          )}
        </Button>
      </form>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleExample(prompt)}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 rounded-full border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
            >
              {prompt.length > 55 ? prompt.slice(0, 55) + "…" : prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
