"use client";

import { motion } from "framer-motion";
import { LeafShadows } from "./LeafShadows";

export function ReservationCTA() {
  return (
    <section
      id="reservation"
      className="relative overflow-hidden py-32 sm:py-44"
    >
      <LeafShadows />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-forest-950 via-forest-800 to-forest-950" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-glow/15 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto max-w-2xl px-6 text-center"
      >
        <p className="mb-5 text-xs tracking-[0.5em] text-mint-mist-200">
          RESERVATION
        </p>
        <h2 className="font-serif text-3xl font-light leading-relaxed tracking-wide sm:text-5xl">
          今夜、空の上で
          <br />
          <span className="text-mist-gradient">深く息をする。</span>
        </h2>
        <p className="mx-auto mt-7 max-w-md text-sm leading-loose text-stone-damp-300">
          ご予約はオンラインで24時間受付中。
          ご不明な点はお気軽にお問い合わせください。
        </p>

        <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/reservation"
            className="rounded-full bg-mint-mist-400 px-10 py-4 text-sm font-medium tracking-wide text-forest-950 transition-transform duration-300 hover:scale-105"
          >
            オンラインで予約する
          </a>
          <a
            href="/contact"
            className="rounded-full border border-mint-mist-300/30 px-10 py-4 text-sm tracking-wide text-stone-damp-100 transition-colors duration-300 hover:border-mint-mist-300/70 hover:text-mint-mist-100"
          >
            お問い合わせ
          </a>
        </div>
      </motion.div>
    </section>
  );
}
