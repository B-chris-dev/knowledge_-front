import { getThemes } from '@/services/themeService'
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    themes: [] as any[],
  }),

  actions: {
    async fetchThemes() {
      this.themes = await getThemes()
    },
  },
})
