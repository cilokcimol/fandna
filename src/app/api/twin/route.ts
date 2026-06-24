import { NextRequest, NextResponse } from "next/server";
import { recallMemories } from "@/lib/memwal";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export async function POST(req: NextRequest) {
  try {
    const { fanTag } = await req.json();

    if (!fanTag) {
      return NextResponse.json({ error: "fanTag is required" }, { status: 400 });
    }

    const allMemories = await recallMemories(fanTag, "predictions opinions picks teams results biases", 40);

    if (allMemories.length === 0) {
      return NextResponse.json({
        fanTag,
        totalPredictions: 0,
        accuracy: 0,
        topTeam: "Unknown",
        personality: "The Blank Slate",
        biases: ["No predictions yet — your DNA is still forming"],
        timeline: ["Day 1: Your story hasn't started yet. Make your first prediction."],
        dayOneSelf: "No predictions on record yet.",
        currentSelf: "Make your first prediction to begin building your Fan DNA.",
        memoriesAnalyzed: 0,
      });
    }

    const memoryBlock = allMemories.join("\n");

    const { text } = await generateText({
      model: openai("gpt-5.4-mini"),
      system: `You are an AI that analyzes a football fan's prediction history to create their unique "Fan DNA" profile. You have access to memories stored on the Walrus blockchain.

Analyze the prediction history and return ONLY a valid JSON object with exactly these fields:
{
  "totalPredictions": number,
  "accuracy": number (0-100, estimate from correct vs wrong predictions),
  "topTeam": "string (team they pick most or seem most biased toward)",
  "personality": "string (e.g. 'The Eternal Optimist', 'The Underdog Chaser', 'The Stats Nerd', 'The Hot Take Artist', 'The Safe Picker', 'The Chaos Agent')",
  "biases": ["string", "string", "string"] (3 specific, honest observations about their prediction patterns),
  "timeline": ["string", "string", "string"] (3 key moments or shifts in their prediction behavior over time),
  "dayOneSelf": "string (1-2 sentences — who were they on day 1? What did they believe?)",
  "currentSelf": "string (1-2 sentences — who are they now after the tournament? How have they evolved?)"
}

Be specific and reference actual predictions from the memory. Be insightful, a little roasty, but fair.`,

      messages: [{
        role: "user",
        content: `Fan tag: ${fanTag}

Full prediction and opinion history from Walrus Memory:
${memoryBlock}

Generate their Fan DNA profile as JSON.`,
      }],
    });

    let profile;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        profile = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found");
      }
    } catch {
      profile = {
        totalPredictions: allMemories.length,
        accuracy: 50,
        topTeam: "Mixed",
        personality: "The Mystery Fan",
        biases: ["Needs more predictions to identify patterns"],
        timeline: ["Building history..."],
        dayOneSelf: "Your story is still forming.",
        currentSelf: "Keep predicting to reveal your true Fan DNA.",
      };
    }

    return NextResponse.json({
      fanTag,
      ...profile,
      memoriesAnalyzed: allMemories.length,
    });
  } catch (err) {
    console.error("twin route error:", err);
    return NextResponse.json({ error: "Failed to build Fan DNA" }, { status: 500 });
  }
}
