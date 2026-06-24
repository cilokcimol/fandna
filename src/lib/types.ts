export interface Prediction {
  type: "prediction";
  fanTag: string;
  match: string;
  homeTeam: string;
  awayTeam: string;
  pick: string;
  scorePrediction: string;
  reasoning: string;
  confidence: number;
  timestamp: number;
  result?: "correct" | "wrong" | "pending";
  actualScore?: string;
}

export interface MemoryEntry {
  text: string;
  score?: number;
}

export interface RoastResponse {
  roast: string;
  stats: {
    totalPredictions: number;
    correctPicks: number;
    accuracy: number;
    biggestBias: string;
  };
}

export interface DebateMessage {
  agent: "blaze" | "axel";
  message: string;
}

export interface FanProfile {
  fanTag: string;
  totalPredictions: number;
  accuracy: number;
  topTeam: string;
  personality: string;
  biases: string[];
  timeline: string[];
  dayOneSelf: string;
  currentSelf: string;
}
