import { NextRequest, NextResponse } from "next/server";
import { rememberPrediction } from "@/lib/memwal";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fanTag, match, homeTeam, awayTeam, pick, scorePrediction, reasoning, confidence } = body;

    if (!fanTag || !match || !pick) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const timestamp = Date.now();
    const dateStr = new Date(timestamp).toISOString().split("T")[0];

    const memoryText = `[PREDICTION] Fan: ${fanTag} | Date: ${dateStr} | Match: ${homeTeam} vs ${awayTeam} | My pick: ${pick} | Predicted score: ${scorePrediction || "not specified"} | Confidence: ${confidence}/5 | Reasoning: "${reasoning || "no reason given"}" | Result: PENDING`;

    await rememberPrediction(fanTag, memoryText);

    return NextResponse.json({
      success: true,
      message: "Prediction stored on Walrus Mainnet",
      preview: memoryText,
    });
  } catch (err) {
    console.error("predict route error:", err);
    return NextResponse.json({ error: "Failed to store prediction" }, { status: 500 });
  }
}
