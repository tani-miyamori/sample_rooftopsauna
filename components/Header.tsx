"use client";

import { useEffect, useState } from "react";
import { AmbientSoundToggle } from "./AmbientSoundToggle";

const NAV = [
  { label: "ととのい", href: "#facility" },
  { label: "料金", href: "#pricing" },
  { label: "アクセス", href: "#access" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-mint-mist-300/10 bg-forest-950/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-[0.25em] text-mist-gradient">
            AOKAZE
          </span>
          <span className="hidden text-[10px] tracking-[0.3em] text-stone-damp-300 sm:inline">
            ROOFTOP SAUNA
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm tracking-wide text-stone-damp-300 transition-colors duration-300 hover:text-mint-mist-200"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AmbientSoundToggle />
          <a
            href="/reservation"
            className="hidden rounded-full bg-mint-mist-400/90 px-4 py-2 text-xs font-medium tracking-wide text-forest-950 transition-all duration-300 hover:bg-mint-mist-300 sm:inline-block"
          >
            予約する
          </a>
        </div>
      </div>
    </header>
  );
}
