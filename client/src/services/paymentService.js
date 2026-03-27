import api from './api'

export const paymentService = {
  /** Create a Stripe Checkout session for a subscription plan */
  createCheckoutSession: async (planId) => {
    const { data } = await api.post('/payments/create-checkout-session', { planId })
    return data // returns { url: 'https://checkout.stripe.com/...' }
  },

  /** Get current user's subscription status */
  getSubscription: async () => {
    const { data } = await api.get('/payments/subscription')
    return data
  },

  /** Cancel subscription at period end */
  cancelSubscription: async () => {
    const { data } = await api.post('/payments/cancel')
    return data
  },

  /** Admin: get all subscriptions */
  adminGetAll: async () => {
    const { data } = await api.get('/admin/subscriptions')
    return data
  },
}
