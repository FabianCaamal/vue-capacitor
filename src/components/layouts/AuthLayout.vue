<script setup lang="ts">
import bgImage from '@/assets/images/bg-login.png'
import carImg from '@/assets/images/car.png'
</script>

<template>
  <div class="auth-layout">
    <!-- Hero: cabecera azul + escenario + auto -->
    <header class="auth-hero">
      <img :src="bgImage" alt="" class="auth-hero__scenery" />
      <div class="auth-hero__header"></div>

      <div class="auth-hero__brand">
        <div class="auth-hero__logo">
          <span class="auth-hero__oval">H</span>
          <span class="auth-hero__name">
            HYUNDAI
            <strong>Contigo</strong>
          </span>
        </div>
        <p class="auth-hero__tagline">AUTOFINANCIAMIENTO DHM</p>
      </div>

      <img :src="carImg" alt="car" class="auth-hero__car" />
    </header>

    <!-- Hoja blanca con el contenido; crece con el formulario -->
    <main class="auth-sheet pb-safe-10">
      <div class="mx-auto w-full max-w-xl h-full">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style lang="scss">
.auth-layout {
  --auth-hero-height: clamp(240px, 38dvh, 460px);
  --auth-overlap: clamp(2rem, 8vw, 3.5rem);

  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100dvh;
  min-height: 100dvh;
  overflow-x: hidden;
  overflow-y: auto;
  background: var(--app-bg-page);
  isolation: isolate;
}

.auth-hero {
  position: relative;
  flex: none;
  width: 100%;
  height: var(--auth-hero-height);
  overflow: hidden;
  background: var(--app-bg-page);

  &__scenery {
    position: absolute;
    inset: auto 0 0 0;
    width: 100%;
    height: 80%;
    object-fit: cover;
    object-position: center bottom;
  }

  &__header {
    position: absolute;
    inset: 0 0 auto 0;
    height: 65%;
    background: var(--app-header-gradient);
  }

  &__brand {
    position: absolute;
    top: calc(env(safe-area-inset-top) + clamp(2.5rem, 7dvh, 4rem));
    left: 0;
    right: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    color: var(--app-on-brand);
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__oval {
    display: grid;
    place-items: center;
    width: clamp(3.5rem, 15vw, 5rem);
    aspect-ratio: 2 / 1;
    border: 2px solid currentColor;
    border-radius: 50%;
    font-size: clamp(1.1rem, 5vw, 1.6rem);
    font-weight: 700;
  }

  &__name {
    display: flex;
    flex-direction: column;
    font-size: clamp(1.1rem, 5.5vw, 1.8rem);
    font-weight: 800;
    line-height: 1;

    strong {
      font-size: 1.25em;
      font-weight: 700;
    }
  }

  &__tagline {
    font-size: clamp(0.6rem, 2.6vw, 0.85rem);
    letter-spacing: 0.3em;
    text-align: center;
  }

  &__car {
    position: absolute;
    left: 50%;
    bottom: calc(var(--auth-overlap) * 0.4);
    z-index: 1;
    width: clamp(220px, 78vw, 420px);
    max-height: 60%;
    object-fit: contain;
    transform: translateX(-50%);
  }
}

.auth-sheet {
  position: relative;
  z-index: 3;
  flex: 1 0 auto;
  margin: calc(var(--auth-overlap) * -1) -10% 0;
  padding-top: 1.5rem;
  // Compensa el margen negativo lateral (10% del ancho del layout)
  // Respeta el notch en horizontal sin perder el padding base
  padding-left: calc(10% + max(2rem, env(safe-area-inset-left)));
  padding-right: calc(10% + max(2rem, env(safe-area-inset-right)));
  background: var(--app-bg-page);
  border-radius: 50% 50% 0 0 / var(--app-auth-curve) var(--app-auth-curve) 0 0;
}
</style>
