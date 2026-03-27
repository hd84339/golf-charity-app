import api from './api'

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    if (data.token) localStorage.setItem('golfgives_token', data.token)
    return data
  },

  register: async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    if (data.token) localStorage.setItem('golfgives_token', data.token)
    return data
  },

  getMe: async () => {
    const { data } = await api.get('/auth/me')
    return data
  },

  logout: async () => {
    await api.post('/auth/logout')
  },
}
