"use client";
import { useState, useRef, useEffect } from "react";
import Nav from "@/components/Nav";
import { Send, Brain, RotateCcw } from "lucide-react";
import Image from "next/image";

interface Message { role: "user" | "assistant"; content: string; id: string; }

const STARTER_QUESTIONS = [
  "What does Cape Verde's draw against Spain tell us about this World Cup?",
  "If you could build a starting 11 from WC2026 players right now, who's in it?",
  "Which manager is winning this tournament on tactics alone?",
  "Tell me honestly: does the 48-team format make this better or worse?",
  "If Scotland knock Brazil out on June 25, what does that mean for South American football?",
  "Which group is the most wide open right now, and why?",
];

export default function ChatPage() {
  const [fanTag, setFanTag] = useState("");
  const [fanTagSet, setFanTagSet] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;
    const userMsg: Message = { role: "user", content, id: Date.now().toString() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fanTag, messages: newMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "Could not generate a response.", id: (Date.now() + 1).toString() },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Connection issue. Try again.", id: (Date.now() + 1).toString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!fanTagSet) {
    return (
      <div className="min-h-screen">
        <Nav />
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)] px-4">
          <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-8 shadow-pop max-w-md w-full">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#1E293B] shadow-pop mb-4 mx-auto flex items-center justify-center" style={{ background: "#1E293B" }}>
              <Image src="/icon_oracle.png" alt="The Oracle" width={64} height={64} className="object-cover" />
            </div>
            <h1 className="text-2xl font-black text-center text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
              The Oracle
            </h1>
            <p className="text-sm text-center text-[#64748B] mb-6">
              Your AI football analyst with a long memory. It knows every prediction you have stored on Walrus and will use it.
            </p>
            <label className="block text-xs font-black uppercase tracking-widest text-[#64748B] mb-2">Your Fan Tag</label>
            <div className="flex gap-2">
              <input
                id="oracle-fan-tag"
                className="input-pop flex-1 px-4 py-2.5 text-sm font-semibold"
                placeholder="e.g. vikajoestar"
                value={fanTag}
                onChange={(e) => setFanTag(e.target.value.toLowerCase().replace(/\s+/g, ""))}
                onKeyDown={(e) => e.key === "Enter" && fanTag && setFanTagSet(true)}
                autoFocus
              />
              <button
                className="btn-pop px-5 py-2.5 rounded-xl font-bold text-white border-2 border-[#1E293B]"
                style={{ background: "#1E293B" }}
                onClick={() => fanTag && setFanTagSet(true)}
              >
                Enter
              </button>
            </div>
            <p className="text-xs text-[#94A3B8] mt-3 text-center">
              Use the same fan tag from the Roast Room. The Oracle has your memory.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <div className="border-b-2 py-4 px-4" style={{ borderColor: "#1E293B", background: "#1E293B" }}>
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white/20 flex-shrink-0">
              <Image src="/icon_oracle.png" alt="The Oracle" width={40} height={40} className="object-cover" />
            </div>
            <div>
              <p className="font-black text-white text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>The Oracle</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
                <p className="text-xs text-white/60">
                  Chatting as <strong className="text-white">{fanTag}</strong> · Walrus Memory active
                </p>
              </div>
            </div>
          </div>
          <button onClick={() => setMessages([])} className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors" title="Clear chat">
            <RotateCcw size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-2xl font-black text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                Ask me anything about the Cup
              </p>
              <p className="text-sm text-[#64748B] mb-8">I have your full prediction history from Walrus. I will use it.</p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-left px-4 py-3 rounded-xl border-2 border-[#E2E8F0] bg-white hover:border-[#FBBF24] transition-all duration-200 text-sm font-medium text-[#1E293B]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-[#1E293B] flex-shrink-0 mt-1">
                  <Image src="/icon_oracle.png" alt="The Oracle" width={32} height={32} className="object-cover" />
                </div>
              )}
              <div
                className="max-w-[75%] px-4 py-3 text-sm leading-relaxed border-2"
                style={{
                  background: m.role === "user" ? "#8B5CF6" : "white",
                  color: m.role === "user" ? "white" : "#1E293B",
                  borderColor: m.role === "user" ? "#8B5CF6" : "#E2E8F0",
                  borderRadius: m.role === "user" ? "20px 20px 4px 20px" : "4px 20px 20px 20px",
                  boxShadow: m.role === "assistant" ? "2px 2px 0px #E2E8F0" : "none",
                }}
              >
                {m.content}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white border-2 border-[#1E293B] flex-shrink-0 mt-1 font-black text-xs" style={{ background: "#8B5CF6" }}>
                  {fanTag.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg overflow-hidden border-2 border-[#1E293B] flex-shrink-0">
                <Image src="/icon_oracle.png" alt="The Oracle" width={32} height={32} className="object-cover" />
              </div>
              <div className="px-4 py-3 bg-white border-2 border-[#E2E8F0]" style={{ borderRadius: "4px 20px 20px 20px" }}>
                <div className="flex gap-1.5 items-center">
                  <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
                  <span className="text-xs text-[#94A3B8] ml-1">Recalling Walrus Memory...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t-2 px-4 py-4" style={{ borderColor: "#E2E8F0", background: "#FFFDF5" }}>
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-3">
          <input
            id="oracle-chat-input"
            className="input-pop flex-1 px-4 py-3 text-sm"
            placeholder="Ask The Oracle anything about the World Cup..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            id="oracle-send"
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-pop flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-white border-2 border-[#1E293B] disabled:opacity-50"
            style={{ background: "#1E293B" }}
          >
            <Send size={16} strokeWidth={2.5} />
          </button>
        </form>
        <p className="text-xs text-center text-[#94A3B8] mt-2">
          Every message is stored to your Walrus Memory
        </p>
      </div>
    </div>
  );
}
