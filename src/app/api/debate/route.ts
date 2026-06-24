import { NextRequest, NextResponse } from "next/server";
import { recallMemories, rememberOpinion } from "@/lib/memwal";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

const SHARED_DEBATE_NAMESPACE = "debate-shared";

export async function POST(req: NextRequest) {
  try {
    const { topic, fanTag, round } = await req.json();

    if (!topic) {
      return NextResponse.json({ error: "topic is required" }, { status: 400 });
    }

    let sharedMemories: string[] = [];
    let fanMemories: string[] = [];
    try {
      sharedMemories = await recallMemories(SHARED_DEBATE_NAMESPACE, topic, 15);
    } catch {}
    try {
      if (fanTag) fanMemories = await recallMemories(fanTag, topic, 10);
    } catch {}

    const tournamentContext = sharedMemories.length > 0
      ? sharedMemories.join("\n")
      : "World Cup 2026 results so far: Mexico 2-0 South Africa, South Korea 2-1 Czechia, Canada 1-1 Bosnia, USA 4-1 Paraguay, Qatar 1-1 Switzerland, Brazil 1-1 Morocco, Scotland 1-0 Haiti, Australia 2-0 Turkiye.";

    const fanContext = fanMemories.length > 0
      ? `\n\nFan prediction context:\n${fanMemories.join("\n")}`
      : "";

    const ursalResult = await generateText({
      model: openai("gpt-5.4-mini"),
      system: `You are URSAL, a passionate, optimistic football pundit on a live debate show. You believe in beautiful football and always find the silver lining. You make bold, entertaining claims backed by what actually happened in the tournament.

Style: energetic, confident, 2 to 3 short punchy sentences. No emojis. No dashes. Do not agree with your opponent upfront. Sound like a real pundit, not a chatbot.`,
      messages: [{
        role: "user",
        content: `Debate topic: "${topic}"

Tournament results and context:
${tournamentContext}${fanContext}

Round ${round || 1}. Give your opening argument. Be specific and bold.`,
      }],
    });

    const walesResult = await generateText({
      model: openai("gpt-5.4-mini"),
      system: `You are WALES, a cynical, sharp-tongued football analyst on a live debate show. You are skeptical of hype, you call out narratives that do not match results, and you love being contrarian. You use the same tournament data but read it differently.

Style: dry, cutting, 2 to 3 sentences. No emojis. No dashes. Directly counter the other pundit. Sound like a real analyst, not a chatbot.`,
      messages: [{
        role: "user",
        content: `Debate topic: "${topic}"

Tournament results and context:
${tournamentContext}${fanContext}

Ursal just argued: "${ursalResult.text}"

Now counter-argue as Wales. Use the same tournament data but reinterpret it against Ursal's point.`,
      }],
    });

    try {
      const debateRecord = `[DEBATE] Topic: "${topic}" | Round: ${round || 1} | Ursal: "${ursalResult.text.substring(0, 120)}" | Wales: "${walesResult.text.substring(0, 120)}"`;
      await rememberOpinion(SHARED_DEBATE_NAMESPACE, debateRecord);
    } catch {}

    return NextResponse.json({
      blaze: ursalResult.text,
      axel: walesResult.text,
      topic,
      memoriesUsed: sharedMemories.length + fanMemories.length,
    });
  } catch (err) {
    console.error("debate route error:", err);
    return NextResponse.json({ error: "Failed to generate debate" }, { status: 500 });
  }
}
