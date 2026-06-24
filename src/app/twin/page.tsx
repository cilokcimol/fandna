"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import { Search, TrendingUp, AlertCircle, Brain, GitCompare } from "lucide-react";
import Image from "next/image";

interface Profile {
  fanTag: string; totalPredictions: number; accuracy: number; topTeam: string;
  personality: string; biases: string[]; timeline: string[];
  dayOneSelf: string; currentSelf: string; memoriesAnalyzed: number;
}

const ACCENT_COLORS = ["#8B5CF6", "#F472B6", "#FBBF24", "#34D399"];

export default function TwinPage() {
  const [fanTag, setFanTag] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");

  const handleLoad = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanTag) return;
    setLoading(true);
    setError("");
    setProfile(null);
    try {
      const res = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fanTag }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); } else { setProfile(data); }
    } catch { setError("Failed to load Club Member profile. Try again."); }
    finally { setLoading(false); }
  };

  const accuracyColor = profile
    ? profile.accuracy >= 60 ? "#34D399" : profile.accuracy >= 40 ? "#FBBF24" : "#F472B6"
    : "#8B5CF6";

  return (
    <div className="min-h-screen">
      <Nav />

      <section className="pt-12 pb-10 px-4 border-b-2" style={{ borderColor: "#34D399", background: "#F0FDF4" }}>
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#1E293B] shadow-pop">
            <Image src="/icon_member.png" alt="Club Member" width={56} height={56} className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-[#16A34A] mb-1">Mode 03</p>
            <h1 className="text-4xl font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Club Member</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Your football identity, built from every prediction stored on Walrus.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <form onSubmit={handleLoad} className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 mb-8 shadow-pop">
          <h2 className="font-black text-lg text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>Load Your Profile</h2>
          <p className="text-sm text-[#64748B] mb-4">
            Enter your fan tag to recall all your predictions from Walrus Memory.
            The more you&apos;ve predicted, the richer your profile.
          </p>
          <div className="flex gap-3">
            <input
              id="twin-fan-tag"
              className="input-pop flex-1 px-4 py-3 text-sm font-semibold"
              placeholder="Your fan tag (e.g. vikajoestar)"
              value={fanTag}
              onChange={(e) => setFanTag(e.target.value.toLowerCase().replace(/\s+/g, ""))}
            />
            <button
              id="load-dna"
              type="submit"
              disabled={loading || !fanTag}
              className="btn-pop flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white border-2 border-[#1E293B] disabled:opacity-50"
              style={{ background: "#34D399" }}
            >
              {loading ? (
                <span className="flex gap-1.5">
                  <span className="typing-dot" style={{ background: "white" }} />
                  <span className="typing-dot" style={{ background: "white" }} />
                  <span className="typing-dot" style={{ background: "white" }} />
                </span>
              ) : (
                <><Search size={16} strokeWidth={2.5} />Load Profile</>
              )}
            </button>
          </div>
          {error && (
            <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
              <AlertCircle size={14} /> {error}
            </div>
          )}
        </form>

        {loading && (
          <div className="text-center py-16">
            <div className="animate-spin-slow w-16 h-16 border-4 border-[#E2E8F0] rounded-full mx-auto mb-4" style={{ borderTopColor: "#34D399" }} />
            <p className="font-semibold text-[#1E293B]">Recalling memories from Walrus...</p>
            <p className="text-sm text-[#64748B] mt-1">Analyzing your prediction history to build your profile</p>
          </div>
        )}

        {profile && !loading && (
          <div className="space-y-6 animate-slide-up">
            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop-mint" style={{ borderColor: "#34D399" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-xl border-2 border-[#1E293B]"
                    style={{ background: "#34D399" }}
                  >
                    {profile.fanTag.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-black text-xl text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>
                      {profile.fanTag}
                    </p>
                    <p className="text-sm font-semibold" style={{ color: "#34D399" }}>{profile.personality}</p>
                  </div>
                </div>
                <div
                  className="text-xs font-semibold px-3 py-1 rounded-full border-2 flex items-center gap-1"
                  style={{ borderColor: "#34D399", color: "#16A34A", background: "#F0FDF4" }}
                >
                  <Brain size={12} strokeWidth={2.5} />
                  {profile.memoriesAnalyzed} memories on Walrus
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl" style={{ background: "#F8FAFC", border: "2px solid #E2E8F0" }}>
                <div className="text-center">
                  <p className="text-3xl font-black" style={{ color: "#8B5CF6", fontFamily: "Outfit, sans-serif" }}>{profile.totalPredictions}</p>
                  <p className="text-xs text-[#64748B]">Predictions</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black" style={{ color: accuracyColor, fontFamily: "Outfit, sans-serif" }}>{profile.accuracy}%</p>
                  <p className="text-xs text-[#64748B]">Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>{profile.topTeam}</p>
                  <p className="text-xs text-[#64748B]">Top Pick</p>
                </div>
              </div>
            </div>

            <div className="border-2 border-[#1E293B] rounded-2xl overflow-hidden shadow-pop">
              <div className="flex items-center gap-2 px-6 py-4 border-b-2 border-[#1E293B]" style={{ background: "#FBBF24" }}>
                <GitCompare size={18} strokeWidth={2.5} />
                <h3 className="font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>The Memory Moment: Before vs Now</h3>
              </div>
              <div className="grid md:grid-cols-2">
                <div className="p-6 border-r-2 border-[#E2E8F0]">
                  <p className="text-xs font-black uppercase tracking-widest text-[#64748B] mb-3">Day 1 Self</p>
                  <p className="text-sm text-[#1E293B] leading-relaxed">{profile.dayOneSelf}</p>
                  <div className="mt-3 inline-block text-xs font-bold px-2 py-1 rounded-full" style={{ background: "#F1F5F9", color: "#94A3B8" }}>
                    No memory yet
                  </div>
                </div>
                <div className="p-6 bg-[#F0FDF4]">
                  <p className="text-xs font-black uppercase tracking-widest text-[#16A34A] mb-3">Current Self</p>
                  <p className="text-sm text-[#1E293B] leading-relaxed">{profile.currentSelf}</p>
                  <div className="mt-3 inline-block text-xs font-bold px-2 py-1 rounded-full" style={{ background: "#DCFCE7", color: "#16A34A" }}>
                    {profile.memoriesAnalyzed} memories analyzed
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop">
              <h3 className="font-black text-lg text-[#1E293B] mb-4 flex items-center gap-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                <TrendingUp size={18} strokeWidth={2.5} style={{ color: "#F472B6" }} />
                Your Prediction Biases
              </h3>
              <div className="space-y-3">
                {profile.biases.map((bias, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl border-2"
                    style={{
                      borderColor: ACCENT_COLORS[i % ACCENT_COLORS.length] + "60",
                      background: ACCENT_COLORS[i % ACCENT_COLORS.length] + "0A",
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black flex-shrink-0"
                      style={{ background: ACCENT_COLORS[i % ACCENT_COLORS.length], marginTop: "1px" }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-sm text-[#1E293B] leading-relaxed">{bias}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop">
              <h3 className="font-black text-lg text-[#1E293B] mb-6" style={{ fontFamily: "Outfit, sans-serif" }}>Your Tournament Timeline</h3>
              <div className="relative">
                <div
                  className="absolute left-3.5 top-0 bottom-0 w-0.5"
                  style={{ background: "#E2E8F0" }}
                />
                <div className="space-y-6">
                  {profile.timeline.map((event, i) => (
                    <div key={i} className="flex gap-5 relative">
                      <div
                        className="w-7 h-7 rounded-full border-2 border-[#1E293B] flex-shrink-0 z-10"
                        style={{ background: ACCENT_COLORS[i % ACCENT_COLORS.length] }}
                      />
                      <div className="flex-1 pt-1 pb-1">
                        <p className="text-sm text-[#1E293B] leading-relaxed">{event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {!profile && !loading && !error && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-2xl mx-auto mb-4 overflow-hidden border-2 border-[#E2E8F0]">
              <Image src="/icon_member.png" alt="" width={80} height={80} className="object-cover opacity-40" />
            </div>
            <p className="font-black text-lg text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>Your profile is waiting to be built</p>
            <p className="text-sm text-[#64748B] mt-2 max-w-sm mx-auto">
              Enter your fan tag above to retrieve your prediction history from Walrus and see your football identity emerge.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
