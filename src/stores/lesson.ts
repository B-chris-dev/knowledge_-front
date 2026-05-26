import { getLessons } from '@/services/cursusService'
import type { Lesson } from '@/types/lesson'
import { defineStore } from 'pinia'

export const useLessonStore = defineStore('lesson', {
  state: () => ({
    lessons: [] as Lesson[],
  }),

  getters: {
    byCursus: (state) => (cursusId: number) =>
      state.lessons.filter((lesson) => lesson.cursus?.id === cursusId),
  },

  actions: {
    async fetchLessons() {
      this.lessons = await getLessons()
    },
  },
})
