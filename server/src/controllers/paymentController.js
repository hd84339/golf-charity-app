import stripe from '../config/stripe.js'
import { createCheckoutSession, handleStripeEvent, cancelSubscription } from '../services/subscriptionService.js'
import { createError } from '../middleware/errorMiddleware.js'
import supabase from '../config/db.js'

export const createSession = async (req, res, next) => {
  try {
    const { planId } = req.body
    const priceMap = {
      monthly: process.env.STRIPE_MONTHLY_PRICE_ID,
      yearly:  process.env.STRIPE_YEARLY_PRICE_ID,
    }
    const priceId = priceMap[planId]
    if (!priceId) throw createError('Invalid plan', 400)

    const url = await createCheckoutSession(req.user.id, req.user.email, priceId)
    res.json({ success: true, url })
  } catch (err) { next(err) }
}

export const getSubscription = async (req, res, next) => {
  try {
    const { data: user } = await supabase
      .from('users')
      .select('is_subscribed, subscription_status, stripe_subscription_id')
      .eq('id', req.user.id)
      .single()
    res.json({ success: true, subscription: user })
  } catch (err) { next(err) }
}

export const cancel = async (req, res, next) => {
  try {
    const result = await cancelSubscription(req.user.id)
    res.json({ success: true, ...result })
  } catch (err) { next(err) }
}

/** Stripe webhook — raw body required, registered in app.js before express.json() */
export const handleWebhook = async (req, res, next) => {
  try {
    const sig   = req.headers['stripe-signature']
    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
    await handleStripeEvent(event)
    res.json({ received: true })
  } catch (err) {
    console.error('Webhook error:', err.message)
    res.status(400).send(`Webhook Error: ${err.message}`)
  }
}

export default { createSession, getSubscription, cancel, handleWebhook }
