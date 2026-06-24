/**
 * Seed script — stores 12 realistic predictions for fan tag "vikajoestar"
 * covering June 23-27 to simulate 4+ days of memory depth.
 * Run WHILE dev server is running: node scripts/seed-vikajoestar.mjs
 */

const BASE = "http://localhost:3000";
const FAN_TAG = "vikajoestar";

const PREDICTIONS = [
  // Day 1 — June 23
  {
    match: "Argentina vs Austria (Group Stage, 2026-06-23)",
    homeTeam: "Argentina", awayTeam: "Austria",
    pick: "Argentina", scorePrediction: "3-0", confidence: 5,
    reasoning: "Argentina are the world champions and Austria have no business being at this tournament. Easy win, probably 3-0. Messi will get at least one.",
    date: "2026-06-23",
  },
  {
    match: "France vs Iraq (Group Stage, 2026-06-23)",
    homeTeam: "France", awayTeam: "Iraq",
    pick: "France", scorePrediction: "4-0", confidence: 5,
    reasoning: "France are probably the best squad at this tournament. Iraq is group stage cannon fodder. This will be embarrassing.",
    date: "2026-06-23",
  },
  {
    match: "Norway vs Senegal (Group Stage, 2026-06-23)",
    homeTeam: "Norway", awayTeam: "Senegal",
    pick: "Norway", scorePrediction: "2-1", confidence: 3,
    reasoning: "Haaland alone should be enough. Senegal are decent but I do not rate them this year.",
    date: "2026-06-23",
  },

  // Day 2 — June 24
  {
    match: "England vs Ghana (Group Stage, 2026-06-24)",
    homeTeam: "England", awayTeam: "Ghana",
    pick: "England", scorePrediction: "2-0", confidence: 4,
    reasoning: "England finally have a squad that can deliver. Ghana are not at the level they were in 2010. Should be comfortable.",
    date: "2026-06-24",
  },
  {
    match: "Portugal vs Uzbekistan (Group Stage, 2026-06-24)",
    homeTeam: "Portugal", awayTeam: "Uzbekistan",
    pick: "Portugal", scorePrediction: "5-0", confidence: 5,
    reasoning: "Honestly this might be a record scoreline. Uzbekistan should not even be here. Portugal will run riot.",
    date: "2026-06-24",
  },

  // Day 3 — June 25
  {
    match: "Scotland vs Brazil (Group Stage, 2026-06-25)",
    homeTeam: "Scotland", awayTeam: "Brazil",
    pick: "Brazil", scorePrediction: "3-0", confidence: 5,
    reasoning: "Scotland are a feel-good story but Brazil are a completely different level. No chance for Scotland here. Brazil by at least 3.",
    date: "2026-06-25",
  },
  {
    match: "Morocco vs Haiti (Group Stage, 2026-06-25)",
    homeTeam: "Morocco", awayTeam: "Haiti",
    pick: "Morocco", scorePrediction: "2-0", confidence: 4,
    reasoning: "Morocco are a genuine dark horse this tournament. Haiti will be defending for their lives. Morocco to win comfortably.",
    date: "2026-06-25",
  },
  {
    match: "Switzerland vs Canada (Group Stage, 2026-06-25)",
    homeTeam: "Switzerland", awayTeam: "Canada",
    pick: "Draw", scorePrediction: "1-1", confidence: 2,
    reasoning: "Both solid but uninspiring teams. Could go either way. I'll say draw but I have no strong feeling on this one.",
    date: "2026-06-25",
  },

  // Day 4 — June 26
  {
    match: "Ecuador vs Germany (Group Stage, 2026-06-26)",
    homeTeam: "Ecuador", awayTeam: "Germany",
    pick: "Germany", scorePrediction: "2-1", confidence: 4,
    reasoning: "Germany are rebuilding but still have too much quality for Ecuador. A tough game but Germany should get through.",
    date: "2026-06-26",
  },
  {
    match: "Japan vs Sweden (Group Stage, 2026-06-26)",
    homeTeam: "Japan", awayTeam: "Sweden",
    pick: "Japan", scorePrediction: "2-1", confidence: 3,
    reasoning: "Japan have been incredible at recent World Cups. Sweden are defensively solid but I trust Japan's counter-attacking system here.",
    date: "2026-06-26",
  },
  {
    match: "Turkey vs United States (Group Stage, 2026-06-26)",
    homeTeam: "Turkey", awayTeam: "United States",
    pick: "Turkey", scorePrediction: "1-0", confidence: 3,
    reasoning: "Playing in the US does not automatically mean the US wins. Turkey are organized and have strong players in Europe. I think they edge this.",
    date: "2026-06-26",
  },

  // Day 5 — June 27
  {
    match: "Norway vs France (Group Stage, 2026-06-27)",
    homeTeam: "Norway", awayTeam: "France",
    pick: "France", scorePrediction: "2-1", confidence: 4,
    reasoning: "Norway gave me a scare against Senegal but France are a completely different test. France should win this but Haaland could always pop up.",
    date: "2026-06-27",
  },
];

async function seedPrediction(pred) {
  try {
    const res = await fetch(`${BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fanTag: FAN_TAG, ...pred }),
    });
    const data = await res.json();
    if (data.success) {
      console.log(`✓ Stored: ${pred.homeTeam} vs ${pred.awayTeam} (${pred.date})`);
    } else {
      console.error(`✗ Failed: ${pred.homeTeam} vs ${pred.awayTeam} — ${data.error}`);
    }
  } catch (e) {
    console.error(`✗ Error: ${pred.homeTeam} vs ${pred.awayTeam} — ${e.message}`);
  }
  // Small delay between calls to avoid overwhelming Walrus
  await new Promise((r) => setTimeout(r, 1500));
}

async function main() {
  console.log(`\nSeeding ${PREDICTIONS.length} predictions for fan tag: ${FAN_TAG}\n`);
  for (const pred of PREDICTIONS) {
    await seedPrediction(pred);
  }
  console.log(`\nDone. Go to /roast and enter "${FAN_TAG}" to see memory in action.\n`);
}

main();
