import * as charityService from '../services/charityService.js'
import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

export const getAll = async (req, res, next) => {
  try {
    const charities = await charityService.getAllCharities(req.query)
    res.json({ success: true, charities })
  } catch (err) { next(err) }
}

export const getById = async (req, res, next) => {
  try {
    const charity = await charityService.getCharityById(req.params.id)
    res.json({ success: true, charity })
  } catch (err) { next(err) }
}

export const selectCharity = async (req, res, next) => {
  try {
    const { charityId, contributionPct } = req.body
    const result = await charityService.selectUserCharity(req.user.id, charityId, contributionPct)
    res.json({ success: true, ...result })
  } catch (err) { next(err) }
}

// ── Admin CRUD ─────────────────────────────────────────────────────

export const adminCreate = async (req, res, next) => {
  try {
    const { data, error } = await supabase.from('charities').insert(req.body).select().single()
    if (error) throw createError('Failed to create charity', 500)
    res.status(201).json({ success: true, charity: data })
  } catch (err) { next(err) }
}

export const adminUpdate = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('charities').update(req.body).eq('id', req.params.id).select().single()
    if (error || !data) throw createError('Charity not found', 404)
    res.json({ success: true, charity: data })
  } catch (err) { next(err) }
}

export const adminDelete = async (req, res, next) => {
  try {
    await supabase.from('charities').update({ is_active: false }).eq('id', req.params.id)
    res.json({ success: true, message: 'Charity deactivated' })
  } catch (err) { next(err) }
}

export default { getAll, getById, selectCharity, adminCreate, adminUpdate, adminDelete }
