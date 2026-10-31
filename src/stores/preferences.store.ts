import { defineStore } from "pinia";

export type PageTransition = "slide" | "fade" | "zoom";

interface PreferencesState {
  theme: "light" | "dark" | "system";
  language: string;
  onboardingCompleted: boolean;
  pageTransition: PageTransition;
}

export const usePreferencesStore = defineStore("preferences", {
  state: (): PreferencesState => ({
    theme: "system",
    language: "es",
    onboardingCompleted: false,
    pageTransition: "slide",
  }),
  persist: true,
  actions: {
    setTheme(theme: PreferencesState["theme"]) {
      this.theme = theme;
    },
    setPageTransition(pageTransition: PageTransition) {
      this.pageTransition = pageTransition;
    },
    completeOnboarding() {
      this.onboardingCompleted = true;
    },
  },
});
