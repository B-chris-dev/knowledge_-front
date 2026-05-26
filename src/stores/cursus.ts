import { getCursus } from '@/services/cursusService'
import type { Cursus } from '@/types/cursus'
import { defineStore } from 'pinia'

export const useCursusStore = defineStore('cursus', {
  state: () => ({
    cursuses: [] as Cursus[],
  }),

  getters: {
    getByTheme: (state) => (themeId: number) =>
      state.cursuses.filter((cursus) => cursus.theme?.id === themeId),
  },

  actions: {
    async fetchCursuses() {
      this.cursuses = await getCursus()
    },
  },
})
