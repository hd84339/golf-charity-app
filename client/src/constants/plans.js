export const PLANS = {
  MONTHLY: {
    id: 'monthly',
    label: 'Monthly',
    priceEnv: 'VITE_STRIPE_MONTHLY_PRICE_ID',
    charityMinPct: 10,
  },
  YEARLY: {
    id: 'yearly',
    label: 'Yearly',
    priceEnv: 'VITE_STRIPE_YEARLY_PRICE_ID',
    charityMinPct: 10,
  },
}

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  CANCELLED: 'cancelled',
  LAPSED: 'lapsed',
}
