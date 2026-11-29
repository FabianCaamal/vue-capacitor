<template>
  <div role="status" aria-busy="true" aria-live="polite">
    <span class="sr-only">Cargando...</span>

    <div aria-hidden="true">
      <div class="flex items-center justify-between gap-3">
        <div class="flex flex-col gap-2">
          <div class="skeleton h-3 w-14"></div>
          <div class="skeleton h-6 w-36"></div>
        </div>
        <div class="flex flex-col gap-2">
          <div class="skeleton h-3 w-14"></div>
          <div class="skeleton h-6 w-20 rounded-pill"></div>
        </div>
      </div>

      <div class="my-3 h-px bg-divider"></div>

      <div class="flex items-start justify-between gap-3">
        <div class="flex flex-1 flex-col gap-2">
          <div class="skeleton h-3 w-20"></div>
          <div class="skeleton h-7 w-28"></div>
        </div>
        <div class="flex flex-1 flex-col gap-2">
          <div class="skeleton h-3 w-20"></div>
          <div class="skeleton h-4 w-24"></div>
          <div class="skeleton h-4 w-20"></div>
        </div>
      </div>
    </div>

    <section class="mt-5 grid grid-cols-4 gap-1.5 sm:gap-3" aria-hidden="true">
      <div
        v-for="n in 4"
        :key="n"
        class="flex min-h-30 flex-col items-center justify-center gap-3 rounded-2xl border border-line-soft px-1 py-4"
      >
        <div class="skeleton h-8 w-8 rounded-md"></div>
        <div class="skeleton h-3 w-full max-w-14"></div>
      </div>
    </section>
  </div>
</template>
