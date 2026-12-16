<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useRecoveryPassStore, RECOVERY_PASS_STEPS } from '@/stores/recoveryPass.store'
import { usePageTransition } from '@/composables/usePageTransition'
import Step01_Request from '@/components/modules/recoveryPass/Step01_Request.vue'
import Step02_Verify from '@/components/modules/recoveryPass/Step02_Verify.vue'
import Step03_Reset from '@/components/modules/recoveryPass/Step03_Reset.vue'

const recoveryPassStore = useRecoveryPassStore()
const { currentStep } = storeToRefs(recoveryPassStore)
const { transitionName } = usePageTransition()

onBeforeUnmount(() => {
  recoveryPassStore.$reset()
})
</script>

<template>
  <div class="auth-form">
    <Transition :name="transitionName('forward', 'zoom')" mode="out-in">
      <Step01_Request v-if="currentStep === RECOVERY_PASS_STEPS.REQUEST" />
      <Step02_Verify v-else-if="currentStep === RECOVERY_PASS_STEPS.VERIFY" />
      <Step03_Reset v-else-if="currentStep === RECOVERY_PASS_STEPS.RESET" />
    </Transition>
  </div>
</template>
