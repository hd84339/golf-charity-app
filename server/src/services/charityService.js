import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

const MIN_CHARITY_PCT = 10 // PRD §08

export const getAllCharities = async (filters = {}) => {
  let query = supabase.from('charities').select('*').eq('is_active', true)
  if (filters.search) query = query.ilike('name', `%${filters.search}%`)
  const { data, error } = await query.order('is_featured', { ascending: false })
  if (error) throw createError('Failed to fetch charities', 500)
  return data
}

export const getCharityById = async (id) => {
  const { data, error } = await supabase
    .from('charities')
    .select('*')
    .eq('id', id)
    .single()
  if (error || !data) throw createError('Charity not found', 404)
  return data
}

export const selectUserCharity = async (userId, charityId, contributionPct) => {
  const pct = Number(contributionPct)
  if (pct < MIN_CHARITY_PCT || pct > 100) {
    throw createError(`Contribution must be between ${MIN_CHARITY_PCT}% and 100%`, 422)
  }

  const charity = await getCharityById(charityId)

  const { error } = await supabase
    .from('users')
    .update({ charity_id: charityId, charity_contribution_pct: pct })
    .eq('id', userId)

  if (error) throw createError('Failed to update charity selection', 500)
  return { charity, contributionPct: pct }
}
