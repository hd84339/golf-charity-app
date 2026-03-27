import { runDraw } from '../services/drawService.js'
import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

/** Public: list of published draws */
export const getDraws = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('draws')
      .select('id, month, drawn_numbers, draw_type, total_pool, jackpot_rolled, status, created_at')
      .eq('status', 'published')
      .order('month', { ascending: false })
    if (error) throw createError('Failed to fetch draws', 500)
    res.json({ success: true, draws: data })
  } catch (err) { next(err) }
}

/** Admin: simulate a draw (not persisted) */
export const simulateDraw = async (req, res, next) => {
  try {
    const { type = 'random', jackpotCarryover = 0 } = req.body
    const result = await runDraw({ type, publish: false, jackpotCarryover })
    res.json({ success: true, simulation: result })
  } catch (err) { next(err) }
}

/** Admin: publish official monthly draw */
export const publishDraw = async (req, res, next) => {
  try {
    const { type = 'random', jackpotCarryover = 0 } = req.body
    const result = await runDraw({ type, publish: true, jackpotCarryover })
    res.status(201).json({ success: true, draw: result })
  } catch (err) { next(err) }
}

/** Admin: list all draws */
export const adminGetDraws = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('draws')
      .select('*')
      .order('month', { ascending: false })
    if (error) throw createError('Failed to fetch draws', 500)
    res.json({ success: true, draws: data })
  } catch (err) { next(err) }
}

export default { getDraws, simulateDraw, publishDraw, adminGetDraws }
