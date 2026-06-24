"use client";

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      <div
        className="animate-float"
        style={{ position: "absolute", top: "-60px", left: "-80px", width: "340px", height: "340px", borderRadius: "50%", background: "#FBBF24", opacity: 0.12, border: "3px solid #FBBF24" }}
      />
      <div
        className="animate-float-r"
        style={{ position: "absolute", top: "20px", right: "80px", width: "120px", height: "120px", borderRadius: "50%", background: "transparent", border: "16px solid #8B5CF6", opacity: 0.25 }}
      />
      <div
        className="animate-float"
        style={{ position: "absolute", bottom: "60px", left: "15%", width: "60px", height: "60px", borderRadius: "12px", background: "#F97316", opacity: 0.18, transform: "rotate(22deg)", animationDelay: "1s" }}
      />
      <div
        className="animate-float-r"
        style={{ position: "absolute", bottom: "100px", right: "15%", width: "80px", height: "80px", background: "#34D399", opacity: 0.20, clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)", animationDelay: "2s" }}
      />
      <div
        style={{ position: "absolute", top: "120px", left: "45%", width: "24px", height: "24px", borderRadius: "50%", background: "#8B5CF6", opacity: 0.3 }}
      />
      <div
        className="animate-float"
        style={{ position: "absolute", top: "60%", right: "8%", width: "100px", height: "36px", borderRadius: "9999px", background: "#F472B6", opacity: 0.15, transform: "rotate(-15deg)", animationDelay: "0.5s" }}
      />
      <div
        className="grid-pattern"
        style={{ position: "absolute", top: "5%", right: "0", width: "50%", height: "90%", opacity: 0.4, borderRadius: "24px" }}
      />
    </div>
  );
}
