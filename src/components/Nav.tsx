"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Zap, Menu, X } from "lucide-react";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/roast", label: "Roast Room", color: "#F97316" },
  { href: "/debate", label: "Debate Club", color: "#8B5CF6" },
  { href: "/twin", label: "Club Member", color: "#34D399" },
  { href: "/chat", label: "The Oracle", color: "#FBBF24" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 pb-1" style={{ background: "transparent" }}>
      <nav
        className="max-w-5xl mx-auto flex items-center justify-between px-3 py-2 rounded-full"
        style={{
          background: "#FFFDF5",
          border: "2px solid #1E293B",
          boxShadow: "4px 4px 0px #1E293B",
        }}
      >
        <Link href="/" className="flex items-center gap-2 group flex-shrink-0" style={{ fontFamily: "Outfit, sans-serif" }}>
          <div className="transition-transform duration-300 group-hover:rotate-6 flex-shrink-0">
            <Image
              src="/fd_badge.png"
              alt="FD"
              width={36}
              height={36}
              className="rounded-full"
              priority
            />
          </div>
          <span className="font-black text-xl text-[#1E293B] hidden sm:block">
            Fan<span style={{ color: "#8B5CF6" }}>DNA</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full font-semibold text-sm transition-all duration-200 border-2"
                style={{
                  borderColor: active ? link.color : "transparent",
                  background: active ? link.color : "transparent",
                  color: active ? "#fff" : "#1E293B",
                  boxShadow: active ? `2px 2px 0px #1E293B` : "none",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/roast"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white border-2 border-[#1E293B] transition-all duration-200 btn-pop"
            style={{ background: "#8B5CF6" }}
          >
            <Zap size={12} strokeWidth={2.5} />
            Walrus Mainnet
          </Link>
          <button
            className="md:hidden p-1.5 rounded-full border-2 border-[#1E293B]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="md:hidden max-w-5xl mx-auto mt-2 rounded-2xl border-2 border-[#1E293B] bg-[#FFFDF5] px-4 py-4 flex flex-col gap-2"
          style={{ boxShadow: "4px 4px 0 #1E293B" }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 rounded-xl font-bold border-2 text-sm text-center"
              style={{ borderColor: link.color, color: link.color }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
