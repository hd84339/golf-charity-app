import { format, parseISO } from 'date-fns'

export const formatDate = (dateStr, pattern = 'dd MMM yyyy') =>
  format(parseISO(dateStr), pattern)

export const formatCurrency = (amount, currency = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(amount)

export const formatPct = (decimal) => `${(decimal * 100).toFixed(0)}%`
