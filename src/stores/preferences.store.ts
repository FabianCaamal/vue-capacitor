import { defineStore } from "pinia";

interface PreferencesState {
  theme: "light" | "dark" | "system";
  language: string;
  onboardingCompleted: boolean;
}

export const usePreferencesStore = defineStore("preferences", {
  state: (): PreferencesState => ({
    theme: "system",
    language: "es",
    onboardingCompleted: false,
  }),

  actions: {
    setTheme(theme: PreferencesState["theme"]) {
      this.theme = theme;
    },

    completeOnboarding() {
      this.onboardingCompleted = true;
    },
  },

  persist: true,
});
