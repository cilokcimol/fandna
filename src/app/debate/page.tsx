"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import { Play, RefreshCw, Database } from "lucide-react";
import Image from "next/image";
import { DEBATE_TOPICS } from "@/lib/wc2026";

interface DebateRound {
  topic: string; ursal: string; wales: string; round: number; memoriesUsed: number;
}

const TOPIC_COLORS = [
  { bg: "#FFF0F8", border: "#F472B6", text: "#BE185D" },
  { bg: "#F5F3FF", border: "#8B5CF6", text: "#6D28D9" },
  { bg: "#FFFBEB", border: "#FBBF24", text: "#92400E" },
  { bg: "#F0FDF4", border: "#34D399", text: "#065F46" },
  { bg: "#EFF6FF", border: "#60A5FA", text: "#1D4ED8" },
  { bg: "#FFF7ED", border: "#FB923C", text: "#9A3412" },
  { bg: "#FDF4FF", border: "#C084FC", text: "#7E22CE" },
  { bg: "#ECFDF5", border: "#4ADE80", text: "#14532D" },
  { bg: "#FEF2F2", border: "#F87171", text: "#991B1B" },
  { bg: "#F0FDF4", border: "#34D399", text: "#065F46" },
  { bg: "#FFFBEB", border: "#FBBF24", text: "#92400E" },
  { bg: "#F5F3FF", border: "#8B5CF6", text: "#6D28D9" },
];

export default function DebatePage() {
  const [topic, setTopic] = useState(DEBATE_TOPICS[0]);
  const [customTopic, setCustomTopic] = useState("");
  const [fanTag, setFanTag] = useState("");
  const [rounds, setRounds] = useState<DebateRound[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const activeTopic = customTopic.trim() || topic;

  const handleDebate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: activeTopic, fanTag: fanTag || undefined, round: currentRound }),
      });
      const data = await res.json();
      if (data.error) {
        console.error("Debate error:", data.error);
        return;
      }
      setRounds((prev) => [{
        topic: activeTopic,
        ursal: data.blaze || "...",
        wales: data.axel || "...",
        round: currentRound,
        memoriesUsed: data.memoriesUsed ?? 0
      }, ...prev]);
      setCurrentRound((r) => r + 1);
    } catch (e) {
      console.error("Failed to call debate API:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Nav />
      <section className="pt-12 pb-10 px-4 border-b-2" style={{ borderColor: "#8B5CF6", background: "#F5F3FF" }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#1E293B] shadow-pop">
              <Image src="/icon_debate.png" alt="Debate Club" width={56} height={56} className="object-cover" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#8B5CF6] mb-1">Mode 02</p>
              <h1 className="text-4xl font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Debate Club</h1>
              <p className="text-sm text-[#64748B] mt-1">Two AI pundits argue using shared tournament memory stored on Walrus.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl border-2 bg-white" style={{ borderColor: "#8B5CF6", boxShadow: "4px 4px 0 #8B5CF6" }}>
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#1E293B] flex-shrink-0">
                <Image src="/ursal_v3.png" alt="Ursal" width={64} height={64} className="object-cover" />
              </div>
              <div>
                <p className="font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Ursal</p>
                <p className="text-xs font-bold px-2 py-0.5 rounded-full mb-1 inline-block" style={{ background: "#EDE9FE", color: "#6D28D9" }}>Optimist</p>
                <p className="text-xs text-[#64748B]">Finds the silver lining in every result.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl border-2 bg-white" style={{ borderColor: "#FBBF24", boxShadow: "4px 4px 0 #FBBF24" }}>
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#1E293B] flex-shrink-0">
                <Image src="/wales_v2.png" alt="Wales" width={64} height={64} className="object-cover" />
              </div>
              <div>
                <p className="font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Wales</p>
                <p className="text-xs font-bold px-2 py-0.5 rounded-full mb-1 inline-block" style={{ background: "#FEFCE8", color: "#92400E" }}>Skeptic</p>
                <p className="text-xs text-[#64748B]">Cuts through hype with cold analysis.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 mb-8 shadow-pop space-y-5">
          <h2 className="font-black text-lg text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Set the Topic</h2>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-3">Hot Topics</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {DEBATE_TOPICS.map((t, idx) => {
                const active = topic === t && !customTopic;
                const palette = TOPIC_COLORS[idx % TOPIC_COLORS.length];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setTopic(t); setCustomTopic(""); }}
                    className="px-3 py-2.5 rounded-xl text-xs font-bold border-2 transition-all duration-200 text-left leading-snug w-full"
                    style={{
                      borderColor: active ? "#1E293B" : palette.border,
                      background: active ? palette.bg : "white",
                      color: active ? palette.text : "#1E293B",
                      boxShadow: active ? `3px 3px 0 ${palette.border}` : "none",
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Or write your own</label>
            <input
              id="custom-topic-input"
              className="input-pop w-full px-4 py-2.5 text-sm"
              placeholder="e.g. Was the referee right in that call?"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
            />
          </div>

          {activeTopic && (
            <div className="flex items-center gap-2 p-3 rounded-xl border-2" style={{ background: "#F5F3FF", borderColor: "#8B5CF6" }}>
              <span className="text-xs font-black text-[#6D28D9]">Debating:</span>
              <span className="text-xs text-[#4C1D95] font-medium flex-1">&quot;{activeTopic}&quot;</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Your Fan Tag</label>
            <input
              id="fan-tag-debate"
              className="input-pop w-full md:w-64 px-4 py-2.5 text-sm"
              placeholder="e.g. vikajoestar"
              value={fanTag}
              onChange={(e) => setFanTag(e.target.value.toLowerCase())}
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold p-3 rounded-xl" style={{ background: "#F5F3FF", border: "2px solid #8B5CF6", color: "#6D28D9" }}>
            <Database size={14} strokeWidth={2.5} />
            Both agents share tournament memory from Walrus Mainnet. Each round adds to their shared knowledge.
          </div>

          <div className="flex gap-3">
            <button
              id="start-debate"
              onClick={handleDebate}
              disabled={loading}
              className="btn-pop flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white border-2 border-[#1E293B] disabled:opacity-50"
              style={{ background: "#8B5CF6" }}
            >
              {loading
                ? <><span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" /></>
                : <><Play size={16} strokeWidth={2.5} />Start Round {currentRound}</>
              }
            </button>
            {rounds.length > 0 && (
              <button
                onClick={() => { setRounds([]); setCurrentRound(1); }}
                className="px-4 py-3 rounded-xl font-bold border-2 border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9] transition-colors"
              >
                <RefreshCw size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>

        {rounds.length === 0 && !loading && (
          <div className="text-center py-16 text-[#64748B]">
            <div className="w-12 h-12 rounded-2xl overflow-hidden mx-auto mb-3 border-2 border-[#E2E8F0]">
              <Image src="/icon_debate.png" alt="" width={48} height={48} className="object-cover opacity-40" />
            </div>
            <p className="font-semibold">No rounds yet. Start the debate above.</p>
            <p className="text-sm mt-1">Agents pull from shared Walrus Memory of the tournament.</p>
          </div>
        )}

        <div className="space-y-8">
          {rounds.map((round, i) => (
            <div key={i} className="animate-slide-up">
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 rounded-full text-xs font-black border-2 border-[#1E293B]" style={{ background: "#FBBF24" }}>Round {round.round}</div>
                <p className="text-sm font-semibold text-[#1E293B]">&quot;{round.topic}&quot;</p>
                <span className="text-xs text-[#94A3B8] ml-auto">{round.memoriesUsed} memories</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div data-reveal="left" className="bg-white border-2 rounded-2xl p-5" style={{ borderColor: "#8B5CF6", boxShadow: "4px 4px 0 #8B5CF6" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#1E293B] flex-shrink-0">
                      <Image src="/ursal_v3.png" alt="Ursal" width={40} height={40} className="object-cover" />
                    </div>
                    <div>
                      <p className="font-black text-sm text-[#1E293B]">Ursal</p>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#EDE9FE", color: "#6D28D9" }}>Optimist</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#1E293B] leading-relaxed">{round.ursal}</p>
                </div>
                <div data-reveal="right" className="bg-white border-2 rounded-2xl p-5" style={{ borderColor: "#FBBF24", boxShadow: "4px 4px 0 #FBBF24" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#1E293B] flex-shrink-0">
                      <Image src="/wales_v2.png" alt="Wales" width={40} height={40} className="object-cover" />
                    </div>
                    <div>
                      <p className="font-black text-sm text-[#1E293B]">Wales</p>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#FEFCE8", color: "#92400E" }}>Skeptic</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#1E293B] leading-relaxed">{round.wales}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
