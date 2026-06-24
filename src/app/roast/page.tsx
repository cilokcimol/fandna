"use client";
import { useState, useRef, useEffect } from "react";
import Nav from "@/components/Nav";
import { Send, Clock, CheckCircle, XCircle, ChevronDown, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import { WC2026_MATCHES, ALL_TEAMS, WC2026_GROUPS, Match } from "@/lib/wc2026";

const TODAY = new Date().toISOString().split("T")[0];
const UPCOMING_MATCHES: Match[] = WC2026_MATCHES.filter(
  (m) => m.date >= TODAY && !m.result
);

interface PredictionLog {
  match: string;
  pick: string;
  score: string;
  reasoning: string;
  confidence: number;
  storedAt: string;
}

const GROUP_COLORS: Record<string, string> = {
  A: "#F472B6", B: "#8B5CF6", C: "#34D399", D: "#FBBF24",
  E: "#60A5FA", F: "#FB923C", G: "#A78BFA", H: "#4ADE80",
  I: "#F87171", J: "#34D399", K: "#FBBF24", L: "#8B5CF6",
};

function GroupBadge({ group, size = "sm" }: { group: string; size?: "sm" | "md" }) {
  const color = GROUP_COLORS[group] ?? "#CBD5E1";
  return (
    <span
      className={`inline-flex items-center justify-center font-black rounded-full border-2 border-[#1E293B] flex-shrink-0 ${
        size === "md" ? "w-8 h-8 text-sm" : "w-5 h-5 text-[10px]"
      }`}
      style={{ background: color, color: "#1E293B" }}
    >
      {group}
    </span>
  );
}

function MatchPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = UPCOMING_MATCHES.find((m) => m.id === value);

  const groupMatches = UPCOMING_MATCHES.filter((m) => m.stage === "Group");
  const knockoutMatches = UPCOMING_MATCHES.filter((m) => m.stage !== "Group");
  const groups = Object.keys(WC2026_GROUPS).sort();

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        id="match-select"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-[#E2E8F0] bg-white hover:border-[#F472B6] transition-all duration-200 text-left"
        style={{ boxShadow: open ? "3px 3px 0 #F472B6" : "2px 2px 0 #E2E8F0" }}
      >
        {selected ? (
          <>
            {selected.group && <GroupBadge group={selected.group} />}
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm text-[#1E293B] truncate">
                {selected.homeTeam} <span className="text-[#64748B] font-normal">vs</span> {selected.awayTeam}
              </p>
              <p className="text-[10px] text-[#94A3B8] mt-0.5 flex items-center gap-1">
                <Calendar size={9} /> {selected.date} · <MapPin size={9} /> {selected.venue}
                {selected.result && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full font-black" style={{ background: "#34D399", color: "#fff" }}>
                    {selected.result}
                  </span>
                )}
              </p>
            </div>
          </>
        ) : (
          <span className="text-sm text-[#94A3B8] flex-1">Select a match...</span>
        )}
        <ChevronDown
          size={16}
          className="flex-shrink-0 text-[#94A3B8] transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0)" }}
        />
      </button>

      {open && (
        <div
          className="absolute z-50 mt-2 w-full bg-white rounded-2xl border-2 border-[#1E293B] overflow-hidden"
          style={{ boxShadow: "4px 4px 0 #1E293B", maxHeight: "360px", overflowY: "auto" }}
        >
          <div className="px-3 pt-3 pb-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-[#94A3B8]">Group Stage</p>
          </div>
          {groups.map((g) => {
            const gMatches = groupMatches.filter((m) => m.group === g);
            if (!gMatches.length) return null;
            return (
              <div key={g}>
                <div
                  className="px-3 py-1.5 flex items-center gap-2 sticky top-0"
                  style={{ background: "#F8FAFC" }}
                >
                  <GroupBadge group={g} />
                  <span className="text-[10px] font-black text-[#64748B] uppercase tracking-wider">Group {g}</span>
                </div>
                {gMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => { onChange(m.id); setOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#FFF0F8] transition-colors text-left group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-[#1E293B]">
                          {m.homeTeam} <span className="text-[#94A3B8] font-normal text-xs">vs</span> {m.awayTeam}
                        </p>
                        {m.result && (
                          <span
                            className="text-[10px] font-black px-1.5 py-0.5 rounded-full"
                            style={{ background: "#DCFCE7", color: "#16A34A" }}
                          >
                            {m.result} FT
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#94A3B8] mt-0.5">
                        {m.date} · {m.venue}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            );
          })}

          {knockoutMatches.length > 0 && (
            <>
              <div className="px-3 pt-3 pb-1 border-t border-[#F1F5F9]">
                <p className="text-[9px] font-black uppercase tracking-widest text-[#94A3B8]">Knockout Stage</p>
              </div>
              {knockoutMatches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => { onChange(m.id); setOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F3FF] transition-colors text-left"
                >
                  <span
                    className="text-[9px] font-black px-2 py-0.5 rounded-full border border-[#8B5CF6] text-[#8B5CF6] flex-shrink-0"
                  >
                    {m.stage.toUpperCase()}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-[#1E293B]">{m.homeTeam} vs {m.awayTeam}</p>
                    <p className="text-[10px] text-[#94A3B8]">{m.date} · {m.venue}</p>
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function RoastPage() {
  const [fanTag, setFanTag] = useState("");
  const [fanTagSaved, setFanTagSaved] = useState(false);
  const [selectedMatchId, setSelectedMatchId] = useState("");
  const [form, setForm] = useState({
    match: "",
    homeTeam: "",
    awayTeam: "",
    pick: "",
    scorePrediction: "",
    reasoning: "",
    confidence: 3,
  });
  const [loading, setLoading] = useState(false);
  const [roastLoading, setRoastLoading] = useState(false);
  const [logs, setLogs] = useState<PredictionLog[]>([]);
  const [roast, setRoast] = useState<{ roast: string; stats: { totalPredictions: number; correctPicks: number; accuracy: number; biggestBias: string }; memoriesUsed: number; memories: string[] } | null>(null);
  const [saveMsg, setSaveMsg] = useState("");

  const handleMatchChange = (matchId: string) => {
    setSelectedMatchId(matchId);
    const m = WC2026_MATCHES.find((x) => x.id === matchId);
    if (m) {
      setForm((f) => ({
        ...f,
        match: `${m.homeTeam} vs ${m.awayTeam} (${m.stage}, ${m.date})`,
        homeTeam: m.homeTeam,
        awayTeam: m.awayTeam,
        pick: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanTag || !form.match || !form.pick) return;
    setLoading(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fanTag, ...form }),
      });
      const data = await res.json();
      if (data.success) {
        const newLog: PredictionLog = {
          match: form.match,
          pick: form.pick,
          score: form.scorePrediction,
          reasoning: form.reasoning,
          confidence: form.confidence,
          storedAt: new Date().toLocaleTimeString(),
        };
        setLogs((prev) => [newLog, ...prev]);
        setForm((f) => ({ ...f, pick: "", scorePrediction: "", reasoning: "", confidence: 3 }));
        setSelectedMatchId("");
        setSaveMsg("Stored on Walrus Mainnet ✓");
        setFanTagSaved(true);
      }
    } catch {
      setSaveMsg("Error storing prediction");
    } finally {
      setLoading(false);
    }
  };

  const handleRoast = async () => {
    if (!fanTag) return;
    setRoastLoading(true);
    setRoast(null);
    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fanTag }),
      });
      const data = await res.json();
      setRoast(data);
    } catch {}
    finally {
      setRoastLoading(false);
    }
  };

  const CONFIDENCE_LABELS = ["", "Just a guess", "Probably right", "Pretty confident", "Very confident", "Absolutely certain"];

  return (
    <div className="min-h-screen">
      <Nav />

      <section className="pt-12 pb-10 px-4 border-b-2" style={{ borderColor: "#F97316", background: "#FFF7ED" }}>
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#1E293B] shadow-pop">
            <Image src="/icon_roast2.png" alt="Roast Room" width={56} height={56} className="object-cover w-full h-full scale-110" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: "#F97316" }}>Mode 01</p>
            <h1 className="text-4xl font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Roast Room</h1>
            <p className="text-sm text-[#64748B] mt-1">Pick a match, predict the winner, and explain your reasoning. Once the result is in, come back and the AI will roast you based on everything you said.</p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
        <div>
          {!fanTagSaved ? (
            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 mb-6 shadow-pop">
              <label className="block text-xs font-black uppercase tracking-widest text-[#1E293B] mb-3">Your Fan Tag</label>
              <p className="text-xs text-[#64748B] mb-4">This is your memory on Walrus. Pick something unique. It&apos;s how the agent identifies you across sessions.</p>
              <div className="flex gap-2">
                <input
                  id="fan-tag-input"
                  className="input-pop flex-1 px-4 py-2.5 text-sm font-semibold"
                  placeholder="e.g. vikajoestar"
                  value={fanTag}
                  onChange={(e) => setFanTag(e.target.value.toLowerCase().replace(/\s+/g, ""))}
                />
                <button
                  className="btn-pop px-4 py-2.5 rounded-xl text-sm font-bold text-white border-2 border-[#1E293B]"
                  style={{ background: "#F97316" }}
                  onClick={() => fanTag && setFanTagSaved(true)}
                >
                  Set
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-white border-2 rounded-2xl p-4 mb-6" style={{ borderColor: "#F97316", boxShadow: "3px 3px 0 #F97316" }}>
              <div>
                <p className="text-xs text-[#64748B]">Fan Tag</p>
                <p className="font-black text-[#1E293B]">{fanTag}</p>
              </div>
              <button className="text-xs text-[#64748B] underline" onClick={() => setFanTagSaved(false)}>Change</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop space-y-5">
            <h2 className="font-black text-lg text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>New Prediction</h2>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Match</label>
              <MatchPicker value={selectedMatchId} onChange={handleMatchChange} />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Your Pick</label>
              {form.homeTeam ? (
                <div className="grid grid-cols-3 gap-2">
                  {[form.homeTeam, "Draw", form.awayTeam].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, pick: t }))}
                      className="py-3 px-2 rounded-xl text-xs font-black border-2 transition-all duration-200 leading-tight"
                      style={{
                        borderColor: form.pick === t ? "#F97316" : "#E2E8F0",
                        background: form.pick === t ? "#F97316" : "white",
                        color: form.pick === t ? "white" : "#1E293B",
                        boxShadow: form.pick === t ? "3px 3px 0 #1E293B" : "none",
                      }}
                    >
                      {t === "Draw" ? "🤝 Draw" : t}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-3 px-4 rounded-xl border-2 border-dashed border-[#E2E8F0] text-xs text-[#94A3B8] text-center">
                  Select a match above first
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Score Prediction</label>
              <input
                id="score-input"
                className="input-pop w-full px-4 py-2.5 text-sm"
                placeholder="e.g. 2-1"
                value={form.scorePrediction}
                onChange={(e) => setForm((f) => ({ ...f, scorePrediction: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">
                Your Reasoning
                <span className="ml-2 font-bold normal-case tracking-normal text-[10px]" style={{ color: "#F97316" }}>← this is what gets roasted</span>
              </label>
              <textarea
                id="reasoning-input"
                className="input-pop w-full px-4 py-2.5 text-sm resize-none"
                rows={3}
                placeholder="Why do you think this will happen?"
                value={form.reasoning}
                onChange={(e) => setForm((f) => ({ ...f, reasoning: e.target.value }))}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#64748B]">Confidence</label>
                <span className="text-xs font-bold" style={{ color: "#F97316" }}>{CONFIDENCE_LABELS[form.confidence]}</span>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, confidence: n }))}
                    className="flex-1 h-2 rounded-full border-2 transition-all duration-150"
                    style={{
                      background: form.confidence >= n ? "#F97316" : "#E2E8F0",
                      borderColor: form.confidence >= n ? "#1E293B" : "transparent",
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              id="submit-prediction"
              type="submit"
              disabled={loading || !fanTag || !form.match || !form.pick}
              className="btn-pop w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white border-2 border-[#1E293B] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#F97316" }}
            >
              {loading ? (
                <span className="flex gap-1.5">
                  <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
                </span>
              ) : (
                <><Send size={16} strokeWidth={2.5} />Store on Walrus</>
              )}
            </button>

            {saveMsg && (
              <p className="text-xs text-center font-semibold" style={{ color: saveMsg.includes("Error") ? "#EF4444" : "#16A34A" }}>
                {saveMsg}
              </p>
            )}
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop">
            <h2 className="font-black text-lg text-[#1E293B] mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>Session Predictions</h2>
            {logs.length === 0 ? (
              <div className="text-center py-8">
                <Clock size={32} className="mx-auto mb-2 text-[#CBD5E1]" />
                <p className="text-sm text-[#64748B]">No predictions yet this session.<br />Your history lives on Walrus across sessions.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {logs.map((log, i) => (
                  <div key={i} className="border-2 rounded-xl p-3 animate-slide-up" style={{ borderColor: "#E2E8F0" }}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-[#1E293B]">{log.match}</p>
                        <p className="text-xs text-[#64748B]">Pick: <strong>{log.pick}</strong>{log.score && <> · Score: {log.score}</>}</p>
                      </div>
                      <span className="text-xs text-[#94A3B8] whitespace-nowrap">{log.storedAt}</span>
                    </div>
                    {log.reasoning && (
                      <p className="text-xs text-[#64748B] mt-2 italic border-t border-[#F1F5F9] pt-2">"{log.reasoning}"</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            id="get-roasted"
            onClick={handleRoast}
            disabled={roastLoading || !fanTag}
            className="btn-pop w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-black text-white border-2 border-[#1E293B] text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "#1E293B" }}
          >
            {roastLoading ? (
              <>
                <span className="flex gap-1.5">
                  <span className="typing-dot" style={{ background: "#F97316" }} />
                  <span className="typing-dot" style={{ background: "#F97316" }} />
                  <span className="typing-dot" style={{ background: "#F97316" }} />
                </span>
                <span>Digging through your Walrus memory...</span>
              </>
            ) : (
              <><Image src="/icon_roast2.png" alt="" width={20} height={20} className="rounded-full" />Roast My Predictions</>
            )}
          </button>

          {roast && (
            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 animate-slide-up" style={{ boxShadow: "4px 4px 0 #F97316" }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl overflow-hidden border-2 border-[#1E293B]">
                  <Image src="/icon_roast2.png" alt="" width={32} height={32} className="object-cover scale-110" />
                </div>
                <div>
                  <p className="font-black text-sm text-[#1E293B]">The Roaster</p>
                  <p className="text-xs text-[#64748B]">{roast.memoriesUsed} memories recalled from Walrus</p>
                </div>
              </div>
              <p className="text-sm text-[#1E293B] leading-relaxed mb-4 font-medium">{roast.roast}</p>
              <div className="grid grid-cols-2 gap-3 border-t-2 pt-4" style={{ borderColor: "#F1F5F9" }}>
                <div className="text-center">
                  <p className="text-2xl font-black" style={{ color: "#8B5CF6", fontFamily: "Outfit, sans-serif" }}>{roast.stats.totalPredictions}</p>
                  <p className="text-xs text-[#64748B]">Total Predictions</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black" style={{ color: roast.stats.accuracy >= 50 ? "#34D399" : "#F97316", fontFamily: "Outfit, sans-serif" }}>{roast.stats.accuracy}%</p>
                  <p className="text-xs text-[#64748B]">Accuracy</p>
                </div>
              </div>
              <div className="mt-3 p-3 rounded-xl text-xs font-semibold" style={{ background: "#FFF7ED", color: "#1E293B", border: "2px solid #F97316" }}>
                Biggest bias: {roast.stats.biggestBias}
              </div>
              <div className="flex gap-2 mt-3">
                <div className="flex-1 text-center p-2 rounded-lg border-2" style={{ borderColor: "#E2E8F0" }}>
                  <p className="text-xs font-black text-[#64748B]">Day 1 You</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <XCircle size={14} style={{ color: "#F97316" }} />
                    <p className="text-xs text-[#94A3B8]">No history</p>
                  </div>
                </div>
                <div className="flex-1 text-center p-2 rounded-lg border-2" style={{ borderColor: "#34D399", background: "#F0FDF4" }}>
                  <p className="text-xs font-black" style={{ color: "#16A34A" }}>Now</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <CheckCircle size={14} style={{ color: "#34D399" }} />
                    <p className="text-xs text-[#16A34A]">Pattern found</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {roast && roast.memories && roast.memories.length > 0 && (
            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 animate-slide-up" style={{ boxShadow: "4px 4px 0 #8B5CF6" }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🧠</span>
                <div>
                  <p className="font-black text-sm text-[#1E293B]">Memory Log from Walrus</p>
                  <p className="text-xs text-[#64748B]">{roast.memories.length} predictions recalled from on-chain storage</p>
                </div>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {roast.memories.map((mem, i) => {
                  const matchM = mem.match(/Match: (.+?) \|/);
                  const pickM = mem.match(/My pick: (.+?) \|/);
                  const dateM = mem.match(/Date: (.+?) \|/);
                  const confM = mem.match(/Confidence: (\d)\/5/);
                  const conf = confM ? parseInt(confM[1]) : 0;
                  return (
                    <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl border border-[#E2E8F0] bg-[#FAFAFA]">
                      <span className="text-[10px] font-black text-[#94A3B8] w-5 flex-shrink-0 pt-0.5">#{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1E293B] truncate">{matchM ? matchM[1] : "Match"}</p>
                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full" style={{ background: "#FFF7ED", color: "#F97316" }}>Pick: {pickM ? pickM[1] : "?"}</span>
                          {conf > 0 && (
                            <div className="flex gap-0.5">
                              {[1,2,3,4,5].map(n => (
                                <span key={n} className="w-1.5 h-1.5 rounded-full" style={{ background: conf >= n ? "#F97316" : "#E2E8F0" }} />
                              ))}
                            </div>
                          )}
                          {dateM && <span className="text-[10px] text-[#94A3B8]">{dateM[1]}</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
