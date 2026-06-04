"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LeafShadows } from "./LeafShadows";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 背景：都会の夜景 × ボタニカルをブレンド */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2000&q=80"
          alt="都会のビル群の夜景"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=2000&q=80"
          alt="ボタニカルな森の緑"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40 mix-blend-soft-light"
        />
      </div>

      {/* フォレストグリーンのグラデオーバーレイ */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/80 via-forest-900/70 to-forest-950" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-forest-950)_95%)]" />

      {/* 揺らめくミントの光 */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-glow/20 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4], x: ["-50%", "-46%", "-50%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <LeafShadows />

      {/* コピー */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 text-xs tracking-[0.5em] text-mint-mist-200"
        >
          ROOFTOP SAUNA ・ TOKYO SKY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.35 }}
          className="font-serif text-4xl font-light leading-[1.4] tracking-wide sm:text-6xl"
        >
          空に、いちばん近い
          <br />
          <span className="text-mist-gradient">森でととのう。</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mx-auto mt-8 max-w-xl text-sm leading-loose text-stone-damp-300 sm:text-base"
        >
          ビルの屋上に広がる、湿った石と緑の楽園。
          <br className="hidden sm:block" />
          風に揺れる葉の音と立ちのぼる水蒸気が、都会の輪郭をほどいていく。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.85 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#reservation"
            className="group relative overflow-hidden rounded-full bg-mint-mist-400 px-8 py-3.5 text-sm font-medium tracking-wide text-forest-950 transition-transform duration-300 hover:scale-105"
          >
            予約する
          </a>
          <a
            href="#facility"
            className="rounded-full border border-mint-mist-300/30 px-8 py-3.5 text-sm tracking-wide text-stone-damp-100 transition-colors duration-300 hover:border-mint-mist-300/70 hover:text-mint-mist-100"
          >
            ととのいを知る
          </a>
        </motion.div>
      </div>

      {/* スクロール誘導 */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-10 w-[1px] bg-gradient-to-b from-mint-mist-300/0 via-mint-mist-300 to-mint-mist-300/0" />
      </motion.div>
    </section>
  );
}
