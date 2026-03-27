import jwt from 'jsonwebtoken'
import supabase from '../config/db.js'

/**
 * Verify JWT and attach user to req.user.
 * Also validates that the subscription is still active.
 */
export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' })
  }

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, role, is_subscribed, subscription_status')
      .eq('id', decoded.id)
      .single()

    if (error || !user) {
      return res.status(401).json({ message: 'User not found' })
    }

    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

/** Require an active subscription to proceed */
export const requireSubscription = (req, res, next) => {
  if (!req.user?.is_subscribed) {
    return res.status(403).json({ message: 'Active subscription required' })
  }
  next()
}
