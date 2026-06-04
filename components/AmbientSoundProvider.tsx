"use client";

import { createContext, useContext } from "react";
import { useAmbientSound } from "@/lib/useAmbientSound";

interface AmbientSoundContextValue {
  isPlaying: boolean;
  toggle: () => void;
}

const AmbientSoundContext = createContext<AmbientSoundContextValue | null>(null);

export function AmbientSoundProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isPlaying, toggle } = useAmbientSound();
  return (
    <AmbientSoundContext.Provider value={{ isPlaying, toggle }}>
      {children}
    </AmbientSoundContext.Provider>
  );
}

export function useAmbientSoundContext() {
  const ctx = useContext(AmbientSoundContext);
  if (!ctx) {
    throw new Error(
      "useAmbientSoundContext は AmbientSoundProvider 内で使用してください",
    );
  }
  return ctx;
}
