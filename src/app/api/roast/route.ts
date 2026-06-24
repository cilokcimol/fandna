import { NextRequest, NextResponse } from "next/server";
import { recallMemories } from "@/lib/memwal";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export async function POST(req: NextRequest) {
  try {
    const { fanTag, context } = await req.json();

    if (!fanTag) {
      return NextResponse.json({ error: "fanTag is required" }, { status: 400 });
    }

    const memories = await recallMemories(fanTag, "predictions pick score match result", 30);

    if (memories.length === 0) {
      return NextResponse.json({
        roast: "You haven't made any predictions yet. Come back with some hot takes first — then I can destroy you properly.",
        stats: { totalPredictions: 0, correctPicks: 0, accuracy: 0, biggestBias: "None yet" },
      });
    }

    const memoryContext = memories.join("\n");

    const { text } = await generateText({
      model: openai("gpt-5.4-mini"),
      system: `You are a savage but lovable AI football pundit called "The Roaster". You have access to a fan's full prediction history stored on Walrus blockchain.

Your job: roast them HARD but with genuine insight. Point out:
- Their specific wrong predictions and why they were ridiculous
- Patterns and biases (teams they always over-rate, upsets they always miss)
- Their worst call of the tournament
- One backhanded compliment for their best call

Style: confident, punchy, funny. Max 4 sentences per section. No emojis. No markdown headers. Write as flowing paragraphs.

At the end, provide a JSON block like this (and ONLY this JSON, nothing else after):
STATS_JSON:{"totalPredictions":N,"correctPicks":N,"accuracy":N,"biggestBias":"team or pattern"}`,

      messages: [
        {
          role: "user",
          content: `Fan tag: ${fanTag}
${context ? `Current context: ${context}` : ""}

Their prediction history from Walrus Memory:
${memoryContext}

Roast them based on this memory. Be specific — call out real predictions they made.`,
        },
      ],
    });

    let roastText = text;
    let stats = { totalPredictions: memories.length, correctPicks: 0, accuracy: 0, biggestBias: "TBD" };

    const statsMatch = text.match(/STATS_JSON:(\{.*?\})/s);
    if (statsMatch) {
      try {
        stats = { ...stats, ...JSON.parse(statsMatch[1]) };
        roastText = text.replace(/STATS_JSON:.*$/s, "").trim();
      } catch {}
    }

    return NextResponse.json({ roast: roastText, stats, memoriesUsed: memories.length, memories });
  } catch (err) {
    console.error("roast route error:", err);
    return NextResponse.json({ error: "Failed to generate roast" }, { status: 500 });
  }
}
