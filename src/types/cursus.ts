import type { Lesson } from './lesson'
import type { Theme } from './theme'

export interface Cursus {
  id: number
  name: string
  price: string
  theme?: Theme
  lessons: Lesson[]
}
