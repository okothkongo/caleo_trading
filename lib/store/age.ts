"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AgeState = {
  verified: boolean;
  denied: boolean;
  hydrated: boolean;
  confirm: () => void;
  deny: () => void;
  reset: () => void;
};

export const useAge = create<AgeState>()(
  persist(
    (set) => ({
      verified: false,
      denied: false,
      hydrated: false,
      confirm: () => set({ verified: true, denied: false }),
      deny: () => set({ denied: true }),
      reset: () => set({ denied: false }),
    }),
    {
      name: "caleot-age",
      skipHydration: true,
      partialize: (s) => ({ verified: s.verified }),
      onRehydrateStorage: () => () => useAge.setState({ hydrated: true }),
    },
  ),
);
