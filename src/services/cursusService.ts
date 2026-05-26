import api from './api'

import type { Cursus } from '@/types/cursus'
import type { Lesson } from '@/types/lesson'
import type { Purchase } from '@/types/purchase'
import type { Theme } from '@/types/theme'

export const getThemes = async (): Promise<Theme[]> => {
  const response = await api.get('/themes')
  return response.data['hydra:member'] || response.data
}

export const getCursus = async (): Promise<Cursus[]> => {
  const response = await api.get('/cursuses')
  return response.data.member || response.data['hydra:member'] || []
}

export const getLessons = async (): Promise<Lesson[]> => {
  const response = await api.get('/lessons')
  return response.data['hydra:member'] || response.data
}

export const getPurchases = async (): Promise<Purchase[]> => {
  const response = await api.get('/purchases')
  return response.data['hydra:member'] || response.data
}

export const hasPurchased = (lessonId: number, purchases: Purchase[]): boolean => {
  return purchases.some((p) => p.lesson.id === lessonId && p.status === 'completed')
}
