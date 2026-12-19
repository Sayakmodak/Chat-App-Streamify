import { create } from "zustand";

export const useStore = create((set) => ({
  theme: localStorage.getItem("streamify-theme") || "forest", // default will be forest theme
  changeTheme: (newTheme) => {
    localStorage.setItem("streamify-theme", newTheme);
    set((state) => ({ theme: (state.theme = newTheme) }));
  },
}));
