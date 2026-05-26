import api from './api'

export const login = async (email: string, password: string) => {
  const response = await api.post(
    '/login_check',
    {
      email,
      password,
    },
    {
      headers: {
        'Content-Type': 'application/json',
      },
      responseType: 'json',
    },
  )

  return response.data
}

export const register = async (email: string, password: string) => {
  const response = await api.post(
    '/register',
    {
      email,
      password,
    },
    {
      headers: {
        'Content-Type': 'application/json',
      },
      responseType: 'json',
    },
  )

  return response.data
}

export const getMe = async () => {
  const response = await api.get('/me')

  return response.data
}
