<script setup lang="ts"></script>

<template>
  <div class="auth-layout">
    <header class="login-hero">
      <svg
        class="login-hero__shape"
        viewBox="0 0 400 270"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H400V225C332 259 250 270 173 258C99 246 88 224 76 172C65 126 36 109 0 94Z" />
      </svg>

      <div class="login-hero__brand">
        <span class="login-hero__oval" aria-hidden="true">H</span>
        <span class="login-hero__name">HYUNDAI <strong>Contigo</strong></span>
        <span class="login-hero__tagline">Autofinanciamiento DHM</span>
      </div>
    </header>

    <main class="auth-sheet pb-safe-10 auth-sheet--login">
      <div class="mx-auto w-full max-w-xl h-full">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style lang="scss">
.auth-layout {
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

.login-hero {
  position: relative;
  flex: none;
  height: clamp(230px, 30dvh, 300px);
  color: #fff;
}

.login-hero__shape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: var(--app-brand);
}

.login-hero__brand {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: calc(env(safe-area-inset-top) + clamp(1.5rem, 4dvh, 2.5rem));
  line-height: 1;
}

.login-hero__oval {
  display: grid;
  place-items: center;
  width: 4.5rem;
  height: 2.5rem;
  border: 3px solid currentColor;
  border-radius: 50%;
  font-size: 2rem;
  font-style: italic;
  font-weight: 800;
}

.login-hero__name {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 0.5rem;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: 0.04em;

  strong {
    font-size: 1.6em;
    letter-spacing: -0.04em;
  }
}

.login-hero__tagline {
  margin-top: 0.5rem;
  font-size: 1rem;
}

.auth-sheet--login {
  margin: 0;
  padding: 1rem max(2rem, env(safe-area-inset-right)) 2rem max(2rem, env(safe-area-inset-left));
  border-radius: 0;
}
</style>
