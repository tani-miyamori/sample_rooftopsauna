"use client";

import { motion } from "framer-motion";

const HOURS = [
  { day: "平日", time: "11:00 – 24:00" },
  { day: "土・日・祝", time: "08:00 – 24:00" },
  { day: "定休日", time: "第2火曜日" },
];

const INFO = [
  { label: "所在地", value: "東京都渋谷区神宮前 0-0-0 AOKAZEビル 屋上 RF" },
  { label: "アクセス", value: "各線「渋谷駅」より徒歩8分 / 「明治神宮前駅」より徒歩6分" },
  { label: "ご予約", value: "完全予約制（当日空きがあれば入館可）" },
];

export function Access() {
  return (
    <section id="access" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.5em] text-mint-mist-200">ACCESS</p>
          <h2 className="font-serif text-3xl font-light tracking-wide sm:text-5xl">
            アクセス・<span className="text-mist-gradient">営業時間</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* 営業時間 ＋ 施設情報 */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="glass-mint rounded-3xl p-8"
          >
            <h3 className="mb-5 font-serif text-xl font-light text-mint-mist-100">
              営業時間
            </h3>
            <dl className="divide-y divide-mint-mist-300/10">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between py-3 text-sm">
                  <dt className="text-stone-damp-300">{h.day}</dt>
                  <dd className="font-medium tracking-wide text-stone-damp-100">
                    {h.time}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mb-4 mt-8 font-serif text-xl font-light text-mint-mist-100">
              施設情報
            </h3>
            <dl className="flex flex-col gap-4">
              {INFO.map((i) => (
                <div key={i.label}>
                  <dt className="text-xs tracking-wider text-mint-mist-200">
                    {i.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone-damp-300">
                    {i.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* 地図プレースホルダ */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative min-h-[320px] overflow-hidden rounded-3xl ring-1 ring-mint-mist-300/15"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--color-mint-mist-400)_0%,transparent_25%)] opacity-30" />
            {/* ピン */}
            <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2">
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-mist-400 opacity-60" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-mint-mist-300" />
              </span>
            </div>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-wider text-stone-damp-300">
              MAP — 渋谷・神宮前エリア
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
