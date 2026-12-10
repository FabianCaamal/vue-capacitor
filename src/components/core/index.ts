import { defineAsyncComponent } from 'vue'

export const AlertError = defineAsyncComponent(() => import('./Alerts/AlertError.vue'))

export const TextInput = defineAsyncComponent(() => import('./TextInput/TextInput.vue'))
export const DateInput = defineAsyncComponent(() => import('./DateInput/DateInput.vue'))
export const PasswordInput = defineAsyncComponent(() => import('./PasswordInput/PasswordInput.vue'))
export const TwoFaInput = defineAsyncComponent(() => import('./TwoFaInput/TwoFaInput.vue'))

export const CarouselCore = defineAsyncComponent(() => import('./CarouselCore/CarouselCore.vue'))
export const AppCaptcha = defineAsyncComponent(() => import('./AppCaptcha/AppCaptcha.vue'))
