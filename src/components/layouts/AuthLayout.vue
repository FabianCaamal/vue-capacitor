<script setup lang="ts">
import bgImage from "@/assets/images/bg-login.png";
import carImg from "@/assets/images/car.png";
</script>

<template>
  <div class="login-background">
    <main class="absolute z-10 px-safe-8 pb-safe-10 bottom-0 w-full">
      <RouterView />
    </main>

    <!-- Cabecera azul -->
    <div class="background-header">
      <div class="background-header__wave"></div>
      <div class="background-header__light"></div>
    </div>

    <!-- Escenario intermedio -->
    <div class="background-scenery">
      <img :src="bgImage" alt="image" />
      <img
        :src="carImg"
        alt="car"
        class="w-[70vw] absolute z-1 bottom-2 left-1/2 -translate-x-1/2"
      />
    </div>

    <!-- Fondo blanco del contenido -->
    <div class="background-content"></div>
  </div>
</template>

<style lang="scss">
.login-background {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  background: #fff;
  isolation: isolate;
}

// Cabecera azul
.background-header {
  position: absolute;
  width: 100%;
  height: 22dvh;
  left: 0px;
  top: 0px;
  z-index: 5;

  background: linear-gradient(
    180deg,
    #0a3d91 0%,
    rgba(10, 61, 145, 0.9) 80%,
    rgba(10, 61, 145, 0) 100%
  );

  &__wave {
    position: absolute;
    width: 130%;
    height: 180px;
    left: -15%;
    bottom: -100px;
    border-radius: 50% 50% 0 0;
    background: rgba(35, 91, 165, 0.35);
    transform: rotate(-8deg);
  }

  &__light {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        155deg,
        transparent 55%,
        rgba(255, 255, 255, 0.035) 55%,
        rgba(255, 255, 255, 0.035) 72%,
        transparent 72%
      ),
      linear-gradient(165deg, transparent 70%, rgba(0, 25, 75, 0.08) 70%);
  }
}

// Escenario intermedio
.background-scenery {
  position: absolute;
  top: 5rem;
  left: 0;
  width: 100%;
  height: 300px;
  overflow: hidden;
}

// Superficie blanca del formulario
.background-content {
  position: absolute;
  top: 20rem;
  left: -10%;
  width: 120%;
  min-height: 100%;
  border-radius: 50% 50% 0 0 / 70px 70px 0 0;
  background: #fff;
}
</style>
