"use client";

/**
 * 風に揺れる「葉の影」と木漏れ日を表現する装飾レイヤー。
 * - SVG の feTurbulence + feDisplacementMap で有機的な葉影のマスクを作る
 * - 複数の radial-gradient レイヤーを leaf-sway / float でゆっくりモーフィング
 * - pointer-events:none・低opacity で操作の邪魔をしない
 * - prefers-reduced-motion 時は globals.css 側でアニメ停止
 */
export function LeafShadows({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {/* 木漏れ日：ミントの光の玉がゆっくり浮遊 */}
      <div className="absolute -left-24 top-10 h-72 w-72 animate-float-slow rounded-full bg-mint-mist-400/10 blur-3xl" />
      <div className="absolute right-[-10%] top-1/3 h-96 w-96 animate-mint-glow rounded-full bg-mint-glow/10 blur-3xl" />

      {/* 葉影レイヤー（SVGノイズマスク） */}
      <svg
        className="absolute inset-0 h-full w-full animate-leaf-sway opacity-40 mix-blend-soft-light"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="leaf-turb">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.045"
              numOctaves={3}
              seed={7}
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0
                      0 0 0 0 0.05
                      0 0 0 0 0.03
                      0 0 0 -1.3 1.05"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#leaf-turb)" />
      </svg>

      {/* 反対方向にゆっくり揺れる第2の葉影 */}
      <svg
        className="absolute inset-0 h-full w-full animate-leaf-sway-slow opacity-25 mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="leaf-turb-2">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.07"
              numOctaves={2}
              seed={29}
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0
                      0 0 0 0 0.02
                      0 0 0 0 0.01
                      0 0 0 -1.6 1.15"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#leaf-turb-2)" />
      </svg>
    </div>
  );
}
