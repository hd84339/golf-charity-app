import supabase from '../config/db.js'
import stripe from '../config/stripe.js'
import { createError } from '../middleware/errorMiddleware.js'

/**
 * Create a Stripe Checkout session for a subscription plan.
 * Returns the redirect URL.
 */
export const createCheckoutSession = async (userId, email, planPriceId) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: email,
    line_items: [{ price: planPriceId, quantity: 1 }],
    metadata: { userId },
    success_url: `${process.env.CLIENT_URL}/dashboard?subscribed=true`,
    cancel_url:  `${process.env.CLIENT_URL}/subscription?cancelled=true`,
  })
  return session.url
}

/**
 * Handle Stripe webhook events to keep DB in sync.
 */
export const handleStripeEvent = async (event) => {
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object
      await supabase
        .from('users')
        .update({
          is_subscribed: true,
          subscription_status: 'active',
          stripe_customer_id: session.customer,
          stripe_subscription_id: session.subscription,
        })
        .eq('id', session.metadata.userId)
      break
    }

    case 'invoice.payment_failed':
    case 'customer.subscription.deleted': {
      const obj = event.data.object
      const customerId = obj.customer
      await supabase
        .from('users')
        .update({ is_subscribed: false, subscription_status: 'lapsed' })
        .eq('stripe_customer_id', customerId)
      break
    }

    case 'customer.subscription.updated': {
      const sub = event.data.object
      await supabase
        .from('users')
        .update({ subscription_status: sub.status })
        .eq('stripe_customer_id', sub.customer)
      break
    }
  }
}

/**
 * Cancel a user's subscription at period end (graceful cancellation).
 */
export const cancelSubscription = async (userId) => {
  const { data: user } = await supabase
    .from('users')
    .select('stripe_subscription_id')
    .eq('id', userId)
    .single()

  if (!user?.stripe_subscription_id) {
    throw createError('No active subscription found', 404)
  }

  await stripe.subscriptions.update(user.stripe_subscription_id, {
    cancel_at_period_end: true,
  })

  return { message: 'Subscription will cancel at end of billing period' }
}
