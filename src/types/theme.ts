import type { Cursus } from './cursus'

export interface Theme {
  id: number
  name: string
  cursuses: Cursus[]
}
