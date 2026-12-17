<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Motion } from 'motion-v'
import { kBlock, kBlockTitle, kButton, kList, kListItem } from 'konsta/vue'
import { FileText } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { useAccountStatementStore } from '@/stores/accountStatement.store'

import AccountSkeletonLoader from '@/components/modules/accountStatus/AccountSkeletonLoader.vue'
import AccountInfoCard from '@/components/modules/accountStatus/AccountInfoCard.vue'
import { formatCurrency } from '@/helpers/formatCurrency'

const $router = useRouter()
const accountStore = useAccountStatementStore()

const clickAccountStatement = () => {
  $router.push({ name: routesNames.accountStatementDocument })
}

onMounted(() => {
  accountStore.load()
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl pt-4">
    <template v-if="accountStore.isLoading">
      <AccountSkeletonLoader />
    </template>

    <template v-else>
      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0 }"
      >
        <AccountInfoCard />
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.1 }"
      >
        <kBlockTitle>Resumen de movimientos</kBlockTitle>

        <kList strong inset>
          <kListItem
            v-for="(movement, index) in accountStore.movementList"
            :key="index"
            :title="movement.title"
          >
            <template #after>
              <span :class="movement.afterClass">
                {{ formatCurrency(movement.after) }}
              </span>
            </template>
          </kListItem>
        </kList>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.2 }"
      >
        <kBlock class="flex gap-2">
          <kButton class="rounded-xl" large @click="clickAccountStatement">
            <FileText class="h-5 w-5 mr-3" />
            <span>Ver estado de cuenta</span>
          </kButton>
        </kBlock>
      </Motion>
    </template>
  </div>
</template>
