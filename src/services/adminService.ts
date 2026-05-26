import api from './api'

export const createCursus = async (name: string, price: string, theme: number) => {
  const response = await api.post('/cursuses', {
    name,
    price,
    theme: `/api/themes/${theme}`,
  })
  return response.data
}

export const createLesson = async (
  name: string,
  price: string,
  text: string,
  video: string,
  cursus: number,
) => {
  const response = await api.post('/lessons', {
    name,
    price,
    text,
    video,
    cursus: `/api/cursuses/${cursus}`,
  })
  return response.data
}

export const createTheme = async (name: string) => {
  const response = await api.post('/themes', {
    name,
  })
  return response.data
}
