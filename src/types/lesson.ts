export interface Lesson {
  id: number
  name: string
  price: string
  video: string
  text: string
  cursus?: {
    id: number
    name: string
  }
}
