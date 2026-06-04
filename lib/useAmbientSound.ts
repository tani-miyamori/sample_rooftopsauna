"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 森の中にいるような環境音（風＋葉擦れ）を Web Audio API で「合成」するフック。
 * 外部音源ファイルを使わず、ノイズ＋フィルタ＋LFO で自然な揺らぎを作る。
 *
 * - デフォルトは OFF
 * - AudioContext はユーザー操作（toggle）時に初めて生成（autoplay制約対応）
 * - master gain でフェードイン/アウトし、ミュート切替をなめらかにする
 */

const FADE_SECONDS = 1.4;
const TARGET_GAIN = 0.5;

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  // 2秒ぶんのピンクノイズ寄りバッファを生成（ループ再生）
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Paul Kellet のピンクノイズ近似フィルタ
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    b6 = white * 0.115926;
    data[i] = pink * 0.11;
  }
  return buffer;
}

interface SoundNodes {
  ctx: AudioContext;
  master: GainNode;
  sources: AudioBufferSourceNode[];
  lfos: OscillatorNode[];
}

export function useAmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const nodesRef = useRef<SoundNodes | null>(null);

  const build = useCallback((): SoundNodes => {
    const ctx = new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext)();

    const buffer = createNoiseBuffer(ctx);
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const sources: AudioBufferSourceNode[] = [];
    const lfos: OscillatorNode[] = [];

    // ── レイヤー1：低くうねる「風」 ──────────────
    {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 480;
      filter.Q.value = 0.8;

      const gain = ctx.createGain();
      gain.gain.value = 0.9;

      // LFO でフィルタ周波数を揺らし、風の強弱を表現
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain).connect(filter.frequency);

      src.connect(filter).connect(gain).connect(master);
      src.start();
      lfo.start();
      sources.push(src);
      lfos.push(lfo);
    }

    // ── レイヤー2：高域の「葉擦れ」 ──────────────
    {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.playbackRate.value = 1.4;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 3200;
      filter.Q.value = 0.6;

      const gain = ctx.createGain();
      gain.gain.value = 0.0;

      // 葉擦れは振幅をゆっくり揺らして「そよぐ」感じに
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.13;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.22;
      const offset = ctx.createConstantSource();
      offset.offset.value = 0.24;
      lfo.connect(lfoGain).connect(gain.gain);
      offset.connect(gain.gain);

      src.connect(filter).connect(gain).connect(master);
      src.start();
      lfo.start();
      offset.start();
      sources.push(src);
      lfos.push(lfo);
    }

    return { ctx, master, sources, lfos };
  }, []);

  const start = useCallback(async () => {
    if (!nodesRef.current) {
      nodesRef.current = build();
      setIsReady(true);
    }
    const { ctx, master } = nodesRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(TARGET_GAIN, now + FADE_SECONDS);
    setIsPlaying(true);
  }, [build]);

  const stop = useCallback(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;
    const { ctx, master } = nodes;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + FADE_SECONDS);
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) stop();
    else void start();
  }, [isPlaying, start, stop]);

  useEffect(() => {
    return () => {
      const nodes = nodesRef.current;
      if (nodes) {
        nodes.lfos.forEach((l) => {
          try {
            l.stop();
          } catch {
            /* already stopped */
          }
        });
        void nodes.ctx.close();
        nodesRef.current = null;
      }
    };
  }, []);

  return { isPlaying, isReady, toggle };
}
