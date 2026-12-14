<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  action: 'login' | 'register' | 'register_validate' | 'password_forgot'
}>()
const emit = defineEmits<{ token: [value: string] }>()

let widgetId: string | undefined
let script: HTMLScriptElement | undefined
const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''

const container = ref<HTMLElement | null>(null)
const error = ref('')

function renderWidget() {
  if (!container.value || !window.turnstile) {
    error.value = 'No se pudo cargar la verificación. Inténtalo de nuevo.'
    return
  }

  try {
    widgetId = window.turnstile.render(container.value, {
      sitekey: siteKey,
      size: 'flexible',
      action: props.action,
      callback: (token) => {
        error.value = ''
        emit('token', token)
      },
      'expired-callback': () => {
        emit('token', '')
        error.value = 'La verificación expiró. Completa la verificación nuevamente.'
      },
      'error-callback': (code) => {
        emit('token', '')
        console.error('Error de Turnstile:', code)
        error.value = 'No se pudo completar la verificación. Inténtalo de nuevo.'
      },
    })
  } catch (cause) {
    console.error('No se pudo mostrar Turnstile:', cause)
    error.value = 'No se pudo cargar la verificación. Inténtalo de nuevo.'
  }
}
function loadWidget() {
  emit('token', '')
  error.value = ''

  if (!siteKey) {
    error.value = 'Configura VITE_TURNSTILE_SITE_KEY para habilitar la verificación.'
    return
  }
  if (window.turnstile) {
    renderWidget()
    return
  }

  script?.remove()
  script = document.createElement('script')
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async = true
  script.onload = renderWidget
  script.onerror = () => {
    error.value = 'No se pudo cargar la verificación. Comprueba tu conexión e inténtalo de nuevo.'
  }
  document.head.appendChild(script)
}

function reset() {
  emit('token', '')
  if (widgetId !== undefined) window.turnstile?.reset(widgetId)
}
function retry() {
  if (widgetId !== undefined) {
    error.value = ''
    reset()
  } else {
    loadWidget()
  }
}

onMounted(loadWidget)
onBeforeUnmount(() => {
  if (widgetId !== undefined) window.turnstile?.remove(widgetId)
  if (script) {
    script.onload = null
    script.onerror = null
    script.remove()
  }
})

defineExpose({ reset })
</script>

<template>
  <div>
    <div ref="container"></div>
    <div v-if="error" role="alert" class="text-sm text-fg-muted">
      {{ error }}
      <button v-if="siteKey" type="button" class="font-semibold text-primary" @click="retry">
        Reintentar
      </button>
    </div>
  </div>
</template>
