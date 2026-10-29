import { computed, onScopeDispose, ref, watchEffect } from "vue";

import { usePreferencesStore } from "@/stores/preferences.store";

export function useTheme() {
  const preferencesStore = usePreferencesStore();

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const systemPrefersDark = ref(mediaQuery.matches);

  const onSystemChange = (event: MediaQueryListEvent) => {
    systemPrefersDark.value = event.matches;
  };
  mediaQuery.addEventListener("change", onSystemChange);
  onScopeDispose(() => mediaQuery.removeEventListener("change", onSystemChange));

  const isDark = computed(() =>
    preferencesStore.theme === "system"
      ? systemPrefersDark.value
      : preferencesStore.theme === "dark",
  );

  // Tailwind/Konsta usan la clase `dark` en <html> para las variantes dark:
  watchEffect(() => {
    document.documentElement.classList.toggle("dark", isDark.value);
    document.documentElement.style.colorScheme = isDark.value ? "dark" : "light";
  });

  return { isDark };
}
