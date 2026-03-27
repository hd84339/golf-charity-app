import api from './api'

export const scoreService = {
  /** Fetch current user's scores (latest 5, reverse chronological) */
  getScores: async () => {
    const { data } = await api.get('/scores')
    return data
  },

  /** Add a new score; backend handles rolling-5 logic */
  addScore: async (score, playedAt) => {
    const { data } = await api.post('/scores', { score, playedAt })
    return data
  },

  /** Edit an existing score entry */
  updateScore: async (scoreId, payload) => {
    const { data } = await api.put(`/scores/${scoreId}`, payload)
    return data
  },

  /** Admin: edit any user's score */
  adminUpdateScore: async (userId, scoreId, payload) => {
    const { data } = await api.put(`/admin/scores/${userId}/${scoreId}`, payload)
    return data
  },
}
