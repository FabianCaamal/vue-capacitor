import { defineStore } from "pinia";

interface AuthState {
  isAuthenticated: boolean;
  username: string;
  password: string;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    isAuthenticated: false,
    username: "",
    password: "",
  }),
  // La contraseña solo vive en memoria: no se escribe en el almacenamiento local
  persist: { pick: ["isAuthenticated", "username"] },
  actions: {
    // Validación temporal: sustituir por la autenticación real cuando exista el backend
    login(username: string, password: string) {
      this.username = username;
      this.password = password;
      this.isAuthenticated = true;
    },
    logout() {
      this.isAuthenticated = false;
      this.username = "";
      this.password = "";
    },
  },
});
