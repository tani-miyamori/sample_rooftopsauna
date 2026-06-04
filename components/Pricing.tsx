"use client";

import { motion } from "framer-motion";

interface Plan {
  name: string;
  en: string;
  price: string;
  unit: string;
  features: string[];
  featured?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "ドロップイン",
    en: "DROP IN",
    price: "¥4,800",
    unit: "/ 120分",
    features: ["サウナ・水風呂・外気浴", "タオル＆館内着付き", "ミネラルウォーター"],
  },
  {
    name: "回数券（6回）",
    en: "TICKET",
    price: "¥26,400",
    unit: "/ 6回",
    features: ["1回あたり ¥4,400", "有効期限6ヶ月", "同伴者シェア可", "優先予約枠"],
    featured: true,
  },
  {
    name: "メンバーシップ",
    en: "MEMBER",
    price: "¥19,800",
    unit: "/ 月",
    features: ["平日フリー入館", "ロウリュ・イベント招待", "専用ロッカー", "ゲスト割引"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.5em] text-mint-mist-200">PLAN</p>
          <h2 className="font-serif text-3xl font-light tracking-wide sm:text-5xl">
            料金・<span className="text-mist-gradient">プラン</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.en}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className={`glass-mint relative flex flex-col rounded-3xl p-8 ${
                plan.featured
                  ? "ring-2 ring-mint-mist-400/50"
                  : "ring-1 ring-mint-mist-300/10"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-mint-mist-400 px-4 py-1 text-[10px] font-medium tracking-wider text-forest-950">
                  おすすめ
                </span>
              )}
              <p className="text-xs tracking-[0.3em] text-mint-mist-200">
                {plan.en}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-light text-stone-damp-100">
                {plan.name}
              </h3>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-serif text-4xl text-mist-gradient">
                  {plan.price}
                </span>
                <span className="text-xs text-stone-damp-300">{plan.unit}</span>
              </div>
              <ul className="mt-7 flex flex-col gap-3 text-sm text-stone-damp-300">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-mist-300" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="/reservation"
                className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-medium tracking-wide transition-all duration-300 ${
                  plan.featured
                    ? "bg-mint-mist-400 text-forest-950 hover:bg-mint-mist-300"
                    : "border border-mint-mist-300/30 text-stone-damp-100 hover:border-mint-mist-300/70"
                }`}
              >
                選ぶ
              </a>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-stone-damp-500">
          ※ 表示価格は税込です。料金・内容は予告なく変更される場合があります。
        </p>
      </div>
    </section>
  );
}
