<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useRegisterStore, REGISTER_STEPS } from '@/stores/register.store'
import { usePageTransition } from '@/composables/usePageTransition'
import Step01_Validate from '@/components/modules/register/Step01_Validate.vue'
import Step02_Verify from '@/components/modules/register/Step02_Verify.vue'
import Step03_Register from '@/components/modules/register/Step03_Register.vue'

const registerStore = useRegisterStore()
const { currentStep } = storeToRefs(registerStore)
const { transitionName } = usePageTransition()

onBeforeUnmount(() => {
  registerStore.$reset()
})
</script>

<template>
  <div class="auth-form">
    <Transition :name="transitionName('forward')" mode="out-in">
      <Step01_Validate v-if="currentStep === REGISTER_STEPS.VALIDATE" />
      <Step02_Verify v-else-if="currentStep === REGISTER_STEPS.VERIFY" />
      <Step03_Register v-else-if="currentStep === REGISTER_STEPS.REGISTER" />
    </Transition>
  </div>
</template>
