<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRegisterStore, REGISTER_STEPS } from '@/stores/register.store'
import Step01_Validate from '@/components/modules/register/Step01_Validate.vue'
import Step02_Verify from '@/components/modules/register/Step02_Verify.vue'

const registerStore = useRegisterStore()
const { currentStep } = storeToRefs(registerStore)
</script>

<template>
  <div class="auth-form">
    <Step01_Validate v-if="currentStep === REGISTER_STEPS.VALIDATE" />
    <Step02_Verify v-if="currentStep === REGISTER_STEPS.VERIFY" />
  </div>
</template>
