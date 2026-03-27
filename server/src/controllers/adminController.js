import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

// ── Users ──────────────────────────────────────────────────────────

export const getUsers = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, full_name, email, role, is_subscribed, subscription_status, charity_id, created_at')
      .order('created_at', { ascending: false })
    if (error) throw createError('Failed to fetch users', 500)
    res.json({ success: true, users: data })
  } catch (err) { next(err) }
}

export const updateUser = async (req, res, next) => {
  try {
    const allowed = ['full_name', 'email', 'role', 'is_subscribed', 'subscription_status']
    const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)))
    const { data, error } = await supabase
      .from('users').update(updates).eq('id', req.params.id).select().single()
    if (error || !data) throw createError('User not found', 404)
    res.json({ success: true, user: data })
  } catch (err) { next(err) }
}

// ── Winners ────────────────────────────────────────────────────────

export const getWinners = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('winners')
      .select('*, users(full_name, email), draws(month, drawn_numbers)')
      .order('created_at', { ascending: false })
    if (error) throw createError('Failed to fetch winners', 500)
    res.json({ success: true, winners: data })
  } catch (err) { next(err) }
}

export const verifyWinner = async (req, res, next) => {
  try {
    const { status } = req.body // 'approved' | 'rejected'
    if (!['approved', 'rejected'].includes(status)) {
      throw createError('Status must be approved or rejected', 422)
    }
    const { data, error } = await supabase
      .from('winners')
      .update({ verification_status: status, verified_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single()
    if (error || !data) throw createError('Winner not found', 404)
    res.json({ success: true, winner: data })
  } catch (err) { next(err) }
}

export const markPaid = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('winners')
      .update({ status: 'paid', paid_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .select()
      .single()
    if (error || !data) throw createError('Winner not found', 404)
    res.json({ success: true, winner: data })
  } catch (err) { next(err) }
}

// ── Reports ────────────────────────────────────────────────────────

export const getReports = async (req, res, next) => {
  try {
    const [usersRes, winnersRes, charitiesRes] = await Promise.all([
      supabase.from('users').select('id, is_subscribed, created_at'),
      supabase.from('winners').select('prize_amount, status'),
      supabase.from('users').select('charity_id, charity_contribution_pct'),
    ])

    const totalUsers       = usersRes.data?.length || 0
    const activeSubscribers = usersRes.data?.filter(u => u.is_subscribed).length || 0
    const totalPrizePool   = winnersRes.data?.reduce((s, w) => s + (w.prize_amount || 0), 0) || 0
    const totalPaid        = winnersRes.data?.filter(w => w.status === 'paid').reduce((s, w) => s + (w.prize_amount || 0), 0) || 0

    res.json({
      success: true,
      reports: { totalUsers, activeSubscribers, totalPrizePool, totalPaid },
    })
  } catch (err) { next(err) }
}

export default { getUsers, updateUser, getWinners, verifyWinner, markPaid, getReports }
