"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LeafShadows } from "./LeafShadows";

const TOPICS = [
  { id: "reservation", label: "ご予約について" },
  { id: "facility", label: "施設・設備について" },
  { id: "group", label: "団体・貸切利用" },
  { id: "other", label: "その他" },
] as const;

export function ContactForm() {
  const [topic, setTopic] = useState<string>("reservation");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
            CONTACT
          </p>
          <h1 className="font-serif text-3xl font-light tracking-wide sm:text-5xl">
            お<span className="text-mist-gradient">問い合わせ</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm leading-loose text-stone-damp-300">
            ご予約・施設・団体利用など、お気軽にお問い合わせください。
            通常2営業日以内にご返信いたします。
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
              お問い合わせを受け付けました
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-loose text-stone-damp-300">
              {name} 様、ありがとうございます。
              <br />
              確認のメールを {email} 宛にお送りしました。
              内容を確認のうえ、改めてご返信いたします。
            </p>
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
            {/* Topic */}
            <fieldset>
              <legend className="mb-3 text-xs tracking-[0.3em] text-mint-mist-200">
                お問い合わせ種別
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {TOPICS.map((t) => (
                  <label
                    key={t.id}
                    className={`cursor-pointer rounded-2xl border p-4 text-center text-sm transition-all duration-300 ${
                      topic === t.id
                        ? "border-mint-mist-400/60 bg-mint-mist-400/10 text-stone-damp-100"
                        : "border-mint-mist-300/15 text-stone-damp-300 hover:border-mint-mist-300/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={t.id}
                      checked={topic === t.id}
                      onChange={(e) => setTopic(e.target.value)}
                      className="sr-only"
                    />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>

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

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-3 block text-xs tracking-[0.3em] text-mint-mist-200"
              >
                お問い合わせ内容
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="ご質問・ご要望をご記入ください。"
                className="w-full resize-none rounded-xl border border-mint-mist-300/15 bg-forest-950/40 px-4 py-3 text-sm leading-relaxed text-stone-damp-100 outline-none transition-colors placeholder:text-stone-damp-500 focus:border-mint-mist-400/60"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-mint-mist-400 px-10 py-4 text-sm font-medium tracking-wide text-forest-950 transition-all duration-300 hover:bg-mint-mist-300"
            >
              送信する
            </button>
          </motion.form>
        )}
      </div>
    </main>
  );
}
