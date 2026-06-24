import Nav from "@/components/Nav";
import FloatingShapes from "@/components/FloatingShapes";
import Link from "next/link";
import Image from "next/image";

const MARQUEE_ITEMS = [
  "Brazil vs Morocco", "France vs Norway", "Scotland vs Brazil",
  "Cape Verde vs Saudi Arabia", "Argentina vs Austria", "England vs Ghana",
  "Uruguay vs Spain", "Norway vs France", "World Cup 2026", "Walrus Memory",
  "Your Predictions Live Forever", "Roast Room", "Debate Club",
];

const FEATURES = [
  {
    icon: "/icon_roast.png",
    title: "Roast Room",
    desc: "Make predictions before a match. Come back after the result and get absolutely destroyed by AI that remembers every wrong call you have ever made.",
    href: "/roast",
    accent: "#F97316",
    tag: "HOT TAKES",
  },
  {
    icon: "/icon_debate.png",
    title: "Debate Club",
    desc: "Two AI pundits named Ursal and Wales argue about matches using shared memory of the entire tournament so far.",
    href: "/debate",
    accent: "#8B5CF6",
    tag: "MULTI-AGENT",
  },
  {
    icon: "/icon_member.png",
    title: "Club Member",
    desc: "Your football identity evolves on-chain. The longer the tournament runs, the more it knows about your biases, patterns, and the teams you always over-rate.",
    href: "/twin",
    accent: "#34D399",
    tag: "MEMORY DEPTH",
  },
  {
    icon: "/icon_oracle.png",
    title: "The Oracle",
    desc: "A personal AI analyst that remembers everything you have ever said about this World Cup. Talk to it. It will surprise you with what it recalls.",
    href: "/chat",
    accent: "#FBBF24",
    tag: "AI CHAT",
  },
];

const WHY_WALRUS = [
  {
    n: "01",
    color: "#F97316",
    title: "Memory that actually changes behaviour",
    desc: "Not logging. Not caching. Real semantic recall that shapes how the agent responds to you on day 4 vs day 1.",
  },
  {
    n: "02",
    color: "#8B5CF6",
    title: "On-chain, forever",
    desc: "Every prediction lives on Walrus Mainnet. Not in a database that can be deleted. Not in a browser cookie. On-chain.",
  },
  {
    n: "03",
    color: "#34D399",
    title: "Grows with the tournament",
    desc: "The agent on day one has almost no context. By the knockout stage it knows your patterns better than you do.",
  },
  {
    n: "04",
    color: "#FBBF24",
    title: "No signup. No wallet. Just a tag.",
    desc: "Enter any fan tag. That tag unlocks your memory across all four modes. Come back tomorrow on any device.",
  },
];

const MEMORY_MOMENTS = [
  { day: "Day 1", quote: "Brazil will definitely win Group C.", verdict: "CONFIDENT", color: "#8B5CF6" },
  { day: "Day 4", quote: "Scotland are overrated. Brazil smashes them.", verdict: "VERY WRONG", color: "#F97316" },
  { day: "Day 8", quote: "Fine, Norway are good. I never said they weren't.", verdict: "BACKTRACKING", color: "#FBBF24" },
  { day: "Final", quote: "I knew Cape Verde would go far all along.", verdict: "LYING", color: "#34D399" },
];

export default function HomePage() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="flex flex-col min-h-screen">
      <Nav />

      <section className="relative overflow-hidden min-h-screen flex items-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
        >
          <source src="/FanDNA.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0"
          style={{
            zIndex: 1,
            background: "linear-gradient(to bottom, rgba(15,12,30,0.55) 0%, rgba(15,12,30,0.75) 60%, rgba(15,12,30,0.92) 100%)",
          }}
        />

        <div className="relative w-full max-w-4xl mx-auto px-6 py-32 flex flex-col items-center text-center" style={{ zIndex: 2 }}>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black mb-8 border-2"
            style={{ borderColor: "#FBBF24", background: "rgba(251,191,36,0.15)", color: "#FBBF24", letterSpacing: "0.08em" }}
          >
            <Image src="/icon_memory.png" alt="" width={16} height={16} className="rounded-full" />
            WALRUS SESSIONS 4: WORLD CUP MEMORY
          </div>

          <h1
            className="font-black leading-tight mb-6"
            style={{
              fontFamily: "Outfit, sans-serif",
              color: "#FFFFFF",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              textShadow: "0 2px 32px rgba(0,0,0,0.5)",
            }}
          >
            Your World Cup{" "}
            <span className="squiggle" style={{ color: "#8B5CF6" }}>Opinions</span>
            <br />
            Live Forever
          </h1>

          <p
            className="mb-10 max-w-xl leading-relaxed"
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              color: "rgba(255,255,255,0.75)",
              fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
            }}
          >
            Every prediction. Every hot take. Every reaction.{" "}
            <strong style={{ color: "#FFFFFF" }}>FanDNA</strong> stores it all on Walrus Mainnet
            and uses it against you in the best possible way.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/roast"
              className="btn-pop inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-white border-2 border-white/20"
              style={{ background: "#F97316", fontSize: "1rem" }}
            >
              <Image src="/icon_roast.png" alt="" width={22} height={22} className="rounded-full" />
              Start Predicting
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black border-2 transition-all duration-200"
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: "1rem",
                borderColor: "rgba(255,255,255,0.4)",
                color: "#FFFFFF",
                background: "rgba(255,255,255,0.08)",
              }}
            >
              <Image src="/icon_oracle.png" alt="" width={22} height={22} className="rounded-full" />
              Ask The Oracle
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-[#1E293B] py-3 overflow-hidden" style={{ background: "#8B5CF6" }}>
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-6 text-white font-bold text-sm uppercase tracking-wider">
              {item}
              <span className="text-[#FBBF24] text-lg">*</span>
            </span>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-24 px-4">
        <FloatingShapes />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-reveal>
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: "#8B5CF6" }}>Four Modes</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>
              Memory that{" "}
              <span style={{ color: "#F97316" }} className="squiggle">changes</span>
              {" "}everything
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <Link
                href={f.href}
                key={f.title}
                data-reveal="pop"
                data-reveal-delay={String(i + 1) as "1"|"2"|"3"|"4"}
                className="group card-pop bg-white border-2 border-[#1E293B] rounded-2xl p-6 block"
                style={{ boxShadow: `4px 4px 0 ${f.accent}` }}
              >
                <div className="w-14 h-14 rounded-2xl overflow-hidden mb-4 border-2 border-[#1E293B] icon-wiggle">
                  <Image src={f.icon} alt={f.title} width={56} height={56} className="object-cover" />
                </div>
                <div className="inline-block text-xs font-black px-2 py-0.5 rounded-full mb-3 border-2" style={{ borderColor: f.accent, color: f.accent, background: `${f.accent}15` }}>
                  {f.tag}
                </div>
                <h3 className="text-xl font-black text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{f.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
                <div className="mt-4 text-xs font-bold flex items-center gap-1" style={{ color: f.accent }}>
                  Try it now
                  <span className="group-hover:translate-x-1 transition-transform">&#8594;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 border-y-2 border-[#1E293B]" style={{ background: "#1E293B" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10" data-reveal>
            <p className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: "#FBBF24" }}>The Before and After</p>
            <h2 className="text-3xl md:text-4xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
              Walrus Memory has receipts
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MEMORY_MOMENTS.map((m, i) => (
              <div
                key={m.day}
                data-reveal
                data-reveal-delay={String(i + 1) as "1"|"2"|"3"|"4"}
                className="rounded-2xl p-5 border-2"
                style={{ borderColor: m.color, background: `${m.color}12` }}
              >
                <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: m.color }}>{m.day}</p>
                <p className="text-sm text-white leading-relaxed italic mb-3">&quot;{m.quote}&quot;</p>
                <span className="text-xs font-black px-2 py-0.5 rounded-full border-2" style={{ borderColor: m.color, color: m.color }}>
                  {m.verdict}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 dot-pattern">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-reveal>
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: "#F97316" }}>Why it matters</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#1E293B]" style={{ fontFamily: "Outfit, sans-serif" }}>
              Built on{" "}
              <span className="squiggle" style={{ color: "#8B5CF6" }}>real memory</span>
            </h2>
            <p className="text-[#64748B] mt-4 max-w-xl mx-auto">
              Most AI agents forget you the moment you close the tab. FanDNA never does.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {WHY_WALRUS.map((w, i) => (
              <div
                key={w.n}
                data-reveal
                data-reveal-delay={String((i % 2) + 1) as "1"|"2"}
                className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop flex gap-5"
              >
                <div
                  className="text-3xl font-black flex-shrink-0 leading-none mt-1"
                  style={{ fontFamily: "Outfit, sans-serif", color: w.color }}
                >
                  {w.n}
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{w.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4" style={{ background: "#1E293B" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16" data-reveal>
            <h2 className="text-4xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>How it works</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { n: "01", title: "Enter your fan tag", desc: "Your personal handle. No wallet. No signup. Just a name that unlocks your memory on Walrus Mainnet.", color: "#F97316" },
              { n: "02", title: "Make predictions", desc: "Pick winners, call scores, explain your reasoning. Every word gets stored as a vector embedding on Walrus.", color: "#8B5CF6" },
              { n: "03", title: "Come back daily", desc: "Results come in. The agent has receipts. Your prediction history shapes every roast, debate, and profile insight.", color: "#FBBF24" },
              { n: "04", title: "Watch your profile emerge", desc: "By day 4 it knows your patterns. By the final it can predict your predictions before you make them.", color: "#34D399" },
            ].map((s, i) => (
              <div
                key={s.n}
                data-reveal
                data-reveal-delay={String(i + 1) as "1"|"2"|"3"|"4"}
                className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 shadow-pop"
              >
                <div className="text-4xl font-black mb-3" style={{ fontFamily: "Outfit, sans-serif", color: s.color }}>{s.n}</div>
                <h3 className="text-lg font-black text-[#1E293B] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{s.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 dot-pattern" data-reveal>
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="rounded-3xl border-2 border-[#1E293B] p-12 relative overflow-hidden"
            style={{ background: "#8B5CF6", boxShadow: "8px 8px 0 #1E293B" }}
          >
            <div className="dot-pattern absolute inset-0 opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
                Your predictions are already wrong.
              </h2>
              <p className="text-white/80 mb-8 text-lg">Let the Oracle tell you exactly how and why.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  href="/roast"
                  className="btn-pop inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-[#1E293B] border-2 border-[#1E293B] text-lg"
                  style={{ background: "#FBBF24" }}
                >
                  <Image src="/icon_roast.png" alt="" width={24} height={24} className="rounded-full" />
                  Enter the Roast Room
                </Link>
                <Link
                  href="/debate"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-white border-2 border-white/60 text-lg transition-all hover:bg-white/20"
                >
                  <Image src="/icon_debate.png" alt="" width={24} height={24} className="rounded-full" />
                  Watch the Debate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 border-y-2 border-[#1E293B]" style={{ background: "#1E293B" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "On-Chain", label: "All memory stored", color: "#8B5CF6" },
            { value: "4 Modes", label: "Roast, Debate, DNA, Oracle", color: "#F97316" },
            { value: "Forever", label: "Walrus persistence", color: "#FBBF24" },
            { value: "Day 1+", label: "Memory depth grows", color: "#34D399" },
          ].map((s, i) => (
            <div key={s.label} data-reveal data-reveal-delay={String(i + 1) as "1"|"2"|"3"|"4"}>
              <p className="text-3xl md:text-4xl font-black mb-1" style={{ color: s.color, fontFamily: "Outfit, sans-serif" }}>{s.value}</p>
              <p className="text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
}
