import type { Component } from 'vue'

export interface AppTab {
  name: string
  label: string
  icon: Component
  hideHeader?: boolean
}
