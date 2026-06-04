"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LeafShadows } from "./LeafShadows";

const PLANS = [
  { id: "dropin", name: "ドロップイン", price: "¥4,800 / 120分" },
  { id: "ticket", name: "回数券（6回）", price: "¥26,400 / 6回" },
  { id: "member", name: "メンバーシップ", price: "¥19,800 / 月" },
] as const;

const TIME_SLOTS = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

export function ReservationForm() {
  const [plan, setPlan] = useState<string>("dropin");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-screen overflow-hidden py-28 sm:py-36">
      <LeafShadows />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-forest-950 via-forest-800 to-forest-950" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-mint-glow/15 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <a
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-xs tracking-wide text-stone-damp-300 transition-colors hover:text-mint-mist-200"
        >
          ← トップに戻る
        </a>

        <div className="mb-12 text-center">
          <p className="mb-4 text-xs tracking-[0.5em] text-mint-mist-200">
            RESERVATION
          </p>
          <h1 className="font-serif text-3xl font-light tracking-wide sm:text-5xl">
            オンライン<span className="text-mist-gradient">予約</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm leading-loose text-stone-damp-300">
            ご希望の日時・プラン・人数を選択してください。
            空にいちばん近い「ととのい」をご用意してお待ちしています。
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-mint rounded-3xl p-10 text-center ring-1 ring-mint-mist-300/20"
          >
            <p className="mb-4 text-xs tracking-[0.4em] text-mint-mist-200">
              THANK YOU
            </p>
            <h2 className="font-serif text-2xl font-light text-stone-damp-100">
              ご予約を承りました
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-loose text-stone-damp-300">
              {name} 様、ありがとうございます。
              <br />
              確認のメールを {email} 宛にお送りしました。
            </p>
            <dl className="mx-auto mt-8 max-w-xs space-y-2 text-left text-sm text-stone-damp-300">
              <div className="flex justify-between border-b border-mint-mist-300/10 pb-2">
                <dt>プラン</dt>
                <dd className="text-stone-damp-100">
                  {PLANS.find((p) => p.id === plan)?.name}
                </dd>
              </div>
              <div className="flex justify-between border-b border-mint-mist-300/10 pb-2">
                <dt>日時</dt>
                <dd className="text-stone-damp-100">
                  {date} {time}
                </dd>
              </div>
              <div className="flex justify-between border-b border-mint-mist-300/10 pb-2">
                <dt>人数</dt>
                <dd className="text-stone-damp-100">{people} 名</dd>
              </div>
            </dl>
            <a
              href="/"
              className="mt-9 inline-block rounded-full border border-mint-mist-300/30 px-8 py-3 text-sm tracking-wide text-stone-damp-100 transition-colors duration-300 hover:border-mint-mist-300/70 hover:text-mint-mist-100"
            >
              トップに戻る
            </a>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="glass-mint space-y-8 rounded-3xl p-8 ring-1 ring-mint-mist-300/10 sm:p-10"
          >
            {/* Plan */}
            <fieldset>
              <legend className="mb-3 text-xs tracking-[0.3em] text-mint-mist-200">
                プラン
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {PLANS.map((p) => (
                  <label
                    key={p.id}
                    className={`cursor-pointer rounded-2xl border p-4 text-center transition-all duration-300 ${
                      plan === p.id
                        ? "border-mint-mist-400/60 bg-mint-mist-400/10"
                        : "border-mint-mist-300/15 hover:border-mint-mist-300/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value={p.id}
                      checked={plan === p.id}
                      onChange={(e) => setPlan(e.target.value)}
                      className="sr-only"
                    />
                    <span className="block text-sm text-stone-damp-100">
                      {p.name}
                    </span>
                    <span className="mt-1 block text-[11px] text-stone-damp-400">
                      {p.price}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Date & Time */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="date"
                  className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200"
                >
                  ご希望日
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-mint-mist-300/15 bg-forest-950/40 px-4 py-3 text-sm text-stone-damp-100 outline-none transition-colors focus:border-mint-mist-400/60 [color-scheme:dark]"
                />
              </div>
              <div>
                <span className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200">
                  時間帯
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`rounded-lg border py-2 text-xs transition-all duration-300 ${
                        time === t
                          ? "border-mint-mist-400/60 bg-mint-mist-400/10 text-mint-mist-100"
                          : "border-mint-mist-300/15 text-stone-damp-300 hover:border-mint-mist-300/40"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* People */}
            <div>
              <span className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200">
                人数
              </span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPeople((n) => Math.max(1, n - 1))}
                  className="h-10 w-10 rounded-full border border-mint-mist-300/20 text-lg text-stone-damp-100 transition-colors hover:border-mint-mist-300/50"
                  aria-label="人数を減らす"
                >
                  −
                </button>
                <span className="w-10 text-center font-serif text-2xl text-stone-damp-100">
                  {people}
                </span>
                <button
                  type="button"
                  onClick={() => setPeople((n) => Math.min(8, n + 1))}
                  className="h-10 w-10 rounded-full border border-mint-mist-300/20 text-lg text-stone-damp-100 transition-colors hover:border-mint-mist-300/50"
                  aria-label="人数を増やす"
                >
                  +
                </button>
                <span className="text-xs text-stone-damp-400">（最大8名）</span>
              </div>
            </div>

            {/* Name & Email */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200"
                >
                  お名前
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="青風 太郎"
                  className="w-full rounded-xl border border-mint-mist-300/15 bg-forest-950/40 px-4 py-3 text-sm text-stone-damp-100 outline-none transition-colors placeholder:text-stone-damp-500 focus:border-mint-mist-400/60"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200"
                >
                  メールアドレス
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-mint-mist-300/15 bg-forest-950/40 px-4 py-3 text-sm text-stone-damp-100 outline-none transition-colors placeholder:text-stone-damp-500 focus:border-mint-mist-400/60"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!time}
              className="w-full rounded-full bg-mint-mist-400 px-10 py-4 text-sm font-medium tracking-wide text-forest-950 transition-all duration-300 hover:bg-mint-mist-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              この内容で予約する
            </button>
            {!time && (
              <p className="-mt-4 text-center text-[11px] text-stone-damp-500">
                ※ 時間帯を選択してください
              </p>
            )}
          </motion.form>
        )}
      </div>
    </main>
  );
}
