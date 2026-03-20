# AI Event Concierge

A Next.js app that takes a natural language description of a corporate event and returns a structured, AI-generated venue proposal.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI**: shadcn/ui + Tailwind CSS
- **AI**: Anthropic Claude (claude-sonnet-4)
- **Storage**: In-memory (swap-ready for Supabase / MongoDB)

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── plan/route.ts       # POST — AI venue generation
│   │   └── history/route.ts    # GET  — fetch stored records
│   ├── globals.css             # Tailwind + shadcn CSS variables
│   ├── layout.tsx
│   └── page.tsx                # Main client page
├── components/
│   ├── ui/                     # shadcn primitives (Button, Card, Badge, Textarea)
│   ├── EventForm.tsx           # Search/input form with example prompts
│   ├── ProposalCard.tsx        # Venue proposal display card
│   ├── LoadingCard.tsx         # Skeleton while AI thinks
│   ├── HistoryList.tsx         # Renders latest + previous proposals
│   └── ErrorMessage.tsx        # Inline error display
└── lib/
    ├── types.ts                # Shared TypeScript interfaces
    ├── utils.ts                # cn(), formatDate()
    ├── llm.ts                  # Anthropic API call + JSON parsing
    └── store.ts                # In-memory store (swap this for your DB)
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get your key at [console.anthropic.com](https://console.anthropic.com).

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Swapping to a Real Database

The storage layer is isolated in `lib/store.ts`. To use Supabase:

1. Install the Supabase client: `npm install @supabase/supabase-js`
2. Replace `saveRecord` and `getAllRecords` in `lib/store.ts` with Supabase queries
3. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to `.env.local`

The API routes (`/api/plan`, `/api/history`) need **zero changes**.

---

## API Reference

### `POST /api/plan`
**Body**: `{ "description": "string" }`  
**Returns**: `{ success: true, record: EventRecord }`

### `GET /api/history`
**Returns**: `{ success: true, records: EventRecord[] }`

### `EventRecord` shape
```ts
{
  id: string;
  userInput: string;
  createdAt: string;         // ISO date string
  proposal: {
    venueName: string;
    location: string;
    estimatedCost: string;
    whyItFits: string;
    capacity: string;
    amenities: string[];
    venueType: string;
  }
}
```
