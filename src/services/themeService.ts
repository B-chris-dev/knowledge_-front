import api from './api'

export interface Theme {
  id: number
  name: string
}

export const getThemes = async (): Promise<Theme[]> => {
  const response = await api.get('/themes')

  return response.data.member ?? []
}
