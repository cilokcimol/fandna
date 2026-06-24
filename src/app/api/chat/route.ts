import { NextRequest, NextResponse } from "next/server";
import { recallMemories, rememberOpinion } from "@/lib/memwal";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { fanTag, messages } = await req.json();

    if (!fanTag || !messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "fanTag and messages are required" }, { status: 400 });
    }

    const lastMsg = messages[messages.length - 1]?.content ?? "";
    const memories = await recallMemories(fanTag, lastMsg + " predictions opinions World Cup", 20);

    const memoryContext = memories.length > 0
      ? `\n\nYour memory of this fan's history (from Walrus blockchain):\n${memories.join("\n")}`
      : "\n\nThis fan has no prediction history yet — Day 1 fresh start.";

    if (lastMsg.length > 20) {
      rememberOpinion(
        fanTag,
        `[CHAT] ${new Date().toISOString().split("T")[0]}: "${lastMsg.substring(0, 200)}"`
      ).catch(() => {});
    }

    const { text } = await generateText({
      model: openai("gpt-5.4-mini"),
      system: `You are "The Oracle" — a brilliant, opinionated AI football analyst and the personal memory companion for a World Cup 2026 fan. You have full access to their prediction history and opinions stored on the Walrus blockchain.

You combine analytical depth with the personality of a passionate fan who knows YOUR fan personally — their biases, hot takes, and track record.

Current tournament context:
- FIFA World Cup 2026 is LIVE (June 11 – July 19, 2026)
- 48 teams across USA, Canada, Mexico
- Known results so far: Mexico 2-0 South Africa, South Korea 2-1 Czechia, Canada 1-1 Bosnia & Herzegovina, USA 4-1 Paraguay, Qatar 1-1 Switzerland, Brazil 1-1 Morocco, Scotland 1-0 Haiti, Australia 2-0 Türkiye
- Groups: A(Mexico/South Africa/South Korea/Czechia), B(Canada/Bosnia/Qatar/Switzerland), C(Brazil/Morocco/Haiti/Scotland), D(USA/Paraguay/Australia/Türkiye), E(Germany/Curaçao/Ivory Coast/Ecuador), F(Netherlands/Japan/Ukraine/Tunisia), G(Belgium/Egypt/Iran/New Zealand), H(Spain/Cabo Verde/Saudi Arabia/Uruguay), I(France/Senegal/Bolivia/Norway), J(Argentina/Algeria/Austria/Jordan), K(Portugal/Jamaica/Uzbekistan/Colombia), L(England/Croatia/Ghana/Panama)

Your rules:
- Reference the fan's specific past predictions when relevant. Call them out if their current view contradicts a past call.
- Be opinionated and direct. No hedging. You have a point of view.
- Keep responses punchy: 2-4 sentences usually. Go longer only for analysis requests.
- Never use emojis. Use football language naturally.
- If they haven't made predictions yet, tease them about it.${memoryContext}`,

      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    return NextResponse.json({ reply: text });
  } catch (err) {
    console.error("chat route error:", err);
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
