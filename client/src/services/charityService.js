import api from './api'

export const charityService = {
  getAll: async (filters = {}) => {
    const { data } = await api.get('/charities', { params: filters })
    return data
  },

  getById: async (id) => {
    const { data } = await api.get(`/charities/${id}`)
    return data
  },

  selectCharity: async (charityId, contributionPct) => {
    const { data } = await api.post('/charities/select', { charityId, contributionPct })
    return data
  },

  donate: async (charityId, amount) => {
    const { data } = await api.post('/charities/donate', { charityId, amount })
    return data
  },

  // Admin CRUD
  create: async (payload) => {
    const { data } = await api.post('/admin/charities', payload)
    return data
  },
  update: async (id, payload) => {
    const { data } = await api.put(`/admin/charities/${id}`, payload)
    return data
  },
  remove: async (id) => {
    const { data } = await api.delete(`/admin/charities/${id}`)
    return data
  },
}
