import { create } from "zustand";

export const useStore = create((set) => ({
  theme: "forest",
  changeTheme: (newTheme) =>
    set((state) => ({ theme: (state.theme = newTheme) })),
}));
