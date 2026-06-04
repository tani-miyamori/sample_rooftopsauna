"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface Step {
  no: string;
  en: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

const STEPS: Step[] = [
  {
    no: "01",
    en: "SAUNA",
    title: "熱に、身をあずける",
    body: "ヒノキとロウリュの蒸気が満ちる小屋。じわりと汗が滲み、思考の輪郭がゆっくりとほどけていく。窓の外には、暮れていく都会の空。",
    image:
      "https://images.unsplash.com/photo-1554647286-f365d7defc2d?auto=format&fit=crop&w=1400&q=80",
    alt: "木の温もりあるサウナ室",
  },
  {
    no: "02",
    en: "WATER",
    title: "冷たさで、目を覚ます",
    body: "屋上にしつらえた水風呂へ。きりりと冷えた水が肌を締め、火照った身体を一瞬で静寂へ運ぶ。羽衣をまとうような感覚。",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80",
    alt: "澄んだ水のクローズアップ",
  },
  {
    no: "03",
    en: "CHILL",
    title: "空の下で、ととのう",
    body: "外気浴のチェアに身を沈める。風に揺れる葉の音、遠い街の灯。心拍がやわらぎ、全身に「ととのい」が広がっていく至福の時間。",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80",
    alt: "夕暮れの森と空",
  },
];

function StepCard({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "center 0.55"],
  });

  // スクロール進行に応じて水蒸気が晴れる
  const steamOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const steamBlur = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const imageFilter: MotionValue<string> = useTransform(
    steamBlur,
    (b) => `blur(${b}px)`,
  );
  const reveal = useTransform(scrollYProgress, [0, 1], [40, 0]);

  const reversed = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
        reversed ? "md:[direction:rtl]" : ""
      }`}
    >
      {/* 画像＋水蒸気オーバーレイ */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl [direction:ltr]">
        <motion.div style={{ filter: imageFilter }} className="absolute inset-0">
          <Image
            src={step.image}
            alt={step.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        {/* 立ちのぼり、晴れていく水蒸気 */}
        <motion.div
          aria-hidden
          style={{ opacity: steamOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-stone-damp-100/30 via-mint-mist-100/40 to-stone-damp-100/60 backdrop-blur-md" />
          <div className="absolute inset-0 animate-steam-rise bg-[radial-gradient(circle_at_30%_70%,var(--color-mint-mist-100)_0%,transparent_45%)] opacity-60" />
          <div className="absolute inset-0 animate-steam-rise bg-[radial-gradient(circle_at_70%_60%,var(--color-stone-damp-100)_0%,transparent_40%)] opacity-50 [animation-delay:-3s]" />
        </motion.div>

        <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-mint-mist-300/20" />
      </div>

      {/* テキスト */}
      <motion.div style={{ y: reveal }} className="[direction:ltr]">
        <div className="mb-4 flex items-baseline gap-4">
          <span className="font-serif text-5xl font-light text-mint-mist-300/40">
            {step.no}
          </span>
          <span className="text-xs tracking-[0.4em] text-mint-mist-200">
            {step.en}
          </span>
        </div>
        <h3 className="mb-5 font-serif text-3xl font-light tracking-wide text-stone-damp-100 sm:text-4xl">
          {step.title}
        </h3>
        <p className="max-w-md text-sm leading-loose text-stone-damp-300">
          {step.body}
        </p>
      </motion.div>
    </div>
  );
}

export function Facility() {
  return (
    <section id="facility" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs tracking-[0.5em] text-mint-mist-200">
            THE RITUAL OF TOTONOI
          </p>
          <h2 className="font-serif text-3xl font-light tracking-wide sm:text-5xl">
            三つの呼吸で、<span className="text-mist-gradient">ととのう</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-loose text-stone-damp-300">
            温める・冷ます・休む。スクロールするほどに水蒸気が晴れ、
            ととのいの輪郭があらわになる。
          </p>
        </div>

        <div className="flex flex-col gap-24 sm:gap-32">
          {STEPS.map((step, i) => (
            <StepCard key={step.no} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
