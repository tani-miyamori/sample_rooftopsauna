"use client";

import { motion } from "framer-motion";
import { useAmbientSoundContext } from "./AmbientSoundProvider";

export function AmbientSoundToggle() {
  const { isPlaying, toggle } = useAmbientSoundContext();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "環境音をオフにする" : "環境音をオンにする"}
      className="group glass-mint relative flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs tracking-wide text-stone-damp-100 transition-colors duration-500 hover:border-mint-mist-300/60"
    >
      {/* 再生中に脈打つミントの光輪 */}
      {isPlaying && (
        <motion.span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-mint-mist-400/20 blur-md"
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* サウンドバー（再生中だけ揺れる） */}
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[2.5px] rounded-full bg-mint-mist-300"
            animate={
              isPlaying
                ? { height: ["35%", "100%", "55%", "85%", "35%"] }
                : { height: "30%" }
            }
            transition={
              isPlaying
                ? {
                    duration: 1.1 + i * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.4 }
            }
            style={{ height: "30%" }}
          />
        ))}
      </span>

      <span className="hidden font-medium sm:inline">
        {isPlaying ? "森の音 ON" : "森の音 OFF"}
      </span>
    </button>
  );
}
