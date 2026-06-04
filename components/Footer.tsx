export function Footer() {
  return (
    <footer className="border-t border-mint-mist-300/10 bg-forest-950 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-serif text-lg tracking-[0.25em] text-mist-gradient">
            AOKAZE
          </p>
          <p className="mt-1 text-[10px] tracking-[0.3em] text-stone-damp-500">
            ROOFTOP SAUNA ・ TOKYO
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-stone-damp-300">
          <a href="#facility" className="transition-colors hover:text-mint-mist-200">
            ととのい
          </a>
          <a href="#pricing" className="transition-colors hover:text-mint-mist-200">
            料金
          </a>
          <a href="#access" className="transition-colors hover:text-mint-mist-200">
            アクセス
          </a>
          <a href="#reservation" className="transition-colors hover:text-mint-mist-200">
            予約
          </a>
        </nav>
      </div>
      <p className="mt-10 text-center text-[11px] text-stone-damp-500">
        © {new Date().getFullYear()} AOKAZE Rooftop Sauna. All rights reserved.
      </p>
    </footer>
  );
}
