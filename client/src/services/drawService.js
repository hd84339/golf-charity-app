import api from './api'

export const drawService = {
  /** Public: list of published draw results */
  getDrawResults: async () => {
    const { data } = await api.get('/draws')
    return data
  },

  /** Admin: run a simulation (not published) */
  simulate: async (drawConfig) => {
    const { data } = await api.post('/admin/draws/simulate', drawConfig)
    return data
  },

  /** Admin: publish the official monthly draw */
  publishDraw: async (drawConfig) => {
    const { data } = await api.post('/admin/draws/publish', drawConfig)
    return data
  },

  /** Admin: get full draw history */
  adminGetDraws: async () => {
    const { data } = await api.get('/admin/draws')
    return data
  },
}
