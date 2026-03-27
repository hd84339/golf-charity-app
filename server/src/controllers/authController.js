import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

export const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body

    // Check duplicate
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single()
    if (existing) throw createError('Email already registered', 409)

    const hashedPassword = await bcrypt.hash(password, 12)

    const { data: user, error } = await supabase
      .from('users')
      .insert({
        full_name: fullName,
        email,
        password_hash: hashedPassword,
        role: 'subscriber',
        is_subscribed: false,
        subscription_status: 'inactive',
        charity_contribution_pct: 10,
      })
      .select('id, full_name, email, role, is_subscribed')
      .single()

    if (error) throw createError('Registration failed', 500)

    const token = signToken(user.id, user.role)
    res.status(201).json({ success: true, token, user })
  } catch (err) {
    next(err)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const { data: user } = await supabase
      .from('users')
      .select('id, full_name, email, password_hash, role, is_subscribed, subscription_status')
      .eq('email', email)
      .single()

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw createError('Invalid email or password', 401)
    }

    const { password_hash, ...safeUser } = user
    const token = signToken(user.id, user.role)
    res.json({ success: true, token, user: safeUser })
  } catch (err) {
    next(err)
  }
}

export const getMe = async (req, res, next) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, full_name, email, role, is_subscribed, subscription_status, charity_id, charity_contribution_pct, created_at')
      .eq('id', req.user.id)
      .single()

    if (error || !user) throw createError('User not found', 404)
    res.json({ success: true, user })
  } catch (err) {
    next(err)
  }
}

export default { register, login, getMe }
