# FanDNA

FanDNA is a World Cup 2026 fan platform that stores every prediction, hot take, and opinion on Walrus Mainnet and uses them to build a living profile of who you are as a football fan. The more you interact, the more the platform knows you.

## What It Does

Every prediction you submit is embedded and stored as a vector on Walrus Mainnet under your personal fan tag. When you return, the platform recalls that history semantically and uses it across four modes.

**Roast Room** — Submit predictions before a match. Come back after the result and receive a roast built from every wrong call you have ever made, with your accuracy stats and biggest bias identified from your Walrus memory.

**Debate Club** — Two AI pundits named Ursal and Wales argue about the tournament using shared Walrus Memory as their knowledge base. Each round adds to that shared memory, so debates get richer as the tournament progresses.

**Club Member** — Enter your fan tag to generate your Fan DNA profile: your personality archetype, the teams you consistently over-rate, your prediction accuracy, a timeline of how your views have shifted, and a before-and-after portrait of who you were on Day 1 versus now.

**The Oracle** — A personal AI analyst that remembers everything you have said about this World Cup. Ask it anything. It responds using the full context of your Walrus memory.

## Tech Stack

- Next.js 16 with App Router and TypeScript
- Tailwind CSS v4
- Walrus Memory via `@mysten-incubation/memwal` for on-chain semantic storage
- Vercel AI SDK with OpenAI for generation and streaming
- Lucide React for icons

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file with the following variables:

```
MEMWAL_PRIVATE_KEY=your_private_key
MEMWAL_ACCOUNT_ID=your_account_id
MEMWAL_SERVER_URL=your_server_url
OPENAI_API_KEY=your_openai_key
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## How Memory Works

Each fan tag maps to an isolated namespace on Walrus Mainnet in the format `fandna-[fantag]`. Predictions are stored as structured text and indexed as vector embeddings. When the platform needs to recall memories, it queries semantically against the stored embeddings and retrieves the most relevant results, not just keyword matches. This means the AI responds based on the full context of your history, not just the most recent entry.

The Debate Club uses a shared namespace called `debate-shared` so both agents accumulate tournament knowledge across all rounds from all users.

## Project Structure

```
src/
  app/
    page.tsx          Homepage with hero video, four mode cards, memory timeline
    roast/            Roast Room — prediction form and AI roast results
    debate/           Debate Club — multi-agent pundit debates
    twin/             Club Member — Fan DNA profile generation
    chat/             The Oracle — personal AI chat with memory
    api/
      predict/        Stores predictions to Walrus Memory
      roast/          Recalls predictions and generates roast
      debate/         Runs two-agent debate using shared memory
      twin/           Generates Fan DNA profile from all memories
      chat/           Oracle chat with memory-augmented context
  components/
    Nav.tsx           Sticky floating island navigation
    FloatingShapes.tsx Decorative animated background shapes
    ScrollReveal.tsx  Intersection observer for scroll animations
  lib/
    memwal.ts         Walrus Memory SDK wrapper
    types.ts          Shared TypeScript interfaces
    wc2026.ts         World Cup 2026 match data and team lists
```

## Walrus Sessions 4

This project was built for Walrus Sessions 4, a hackathon focused on demonstrating real-world use of Walrus Memory for persistent, semantic, on-chain agent state.
