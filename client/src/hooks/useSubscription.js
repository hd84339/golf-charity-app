import { useState, useEffect } from 'react'
import { paymentService } from '../services/paymentService'

export function useSubscription() {
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading]           = useState(true)

  useEffect(() => {
    paymentService.getSubscription()
      .then((data) => setSubscription(data.subscription))
      .catch(() => setSubscription(null))
      .finally(() => setLoading(false))
  }, [])

  const subscribe = async (planId) => {
    const { url } = await paymentService.createCheckoutSession(planId)
    window.location.href = url // redirect to Stripe Checkout
  }

  const cancel = async () => {
    await paymentService.cancelSubscription()
    setSubscription((prev) => ({ ...prev, cancelAtPeriodEnd: true }))
  }

  return { subscription, loading, subscribe, cancel }
}
