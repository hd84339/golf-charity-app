import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

const SCORE_MIN  = 1
const SCORE_MAX  = 45
const MAX_SCORES = 5

/**
 * Return a user's scores, newest first.
 */
export const getUserScores = async (userId) => {
  const { data, error } = await supabase
    .from('scores')
    .select('*')
    .eq('user_id', userId)
    .order('played_at', { ascending: false })

  if (error) throw createError('Failed to fetch scores', 500)
  return data
}

/**
 * Add a new score, enforcing the rolling-5 rule:
 *   - Validate range 1–45
 *   - If user already has 5 scores, delete the oldest before inserting
 */
export const addScore = async (userId, score, playedAt) => {
  const numScore = Number(score)
  if (!Number.isInteger(numScore) || numScore < SCORE_MIN || numScore > SCORE_MAX) {
    throw createError(`Score must be an integer between ${SCORE_MIN} and ${SCORE_MAX}`, 422)
  }

  const existing = await getUserScores(userId)

  if (existing.length >= MAX_SCORES) {
    // Delete oldest entry
    const oldest = existing[existing.length - 1]
    await supabase.from('scores').delete().eq('id', oldest.id)
  }

  const { data, error } = await supabase
    .from('scores')
    .insert({ user_id: userId, score: numScore, played_at: playedAt })
    .select()
    .single()

  if (error) throw createError('Failed to save score', 500)

  return getUserScores(userId) // return full updated list
}

/**
 * Update an existing score entry.
 */
export const updateScore = async (userId, scoreId, payload) => {
  const { score, playedAt } = payload
  const numScore = Number(score)

  if (!Number.isInteger(numScore) || numScore < SCORE_MIN || numScore > SCORE_MAX) {
    throw createError(`Score must be between ${SCORE_MIN} and ${SCORE_MAX}`, 422)
  }

  const { data, error } = await supabase
    .from('scores')
    .update({ score: numScore, played_at: playedAt })
    .eq('id', scoreId)
    .eq('user_id', userId) // ownership check
    .select()
    .single()

  if (error || !data) throw createError('Score not found or access denied', 404)
  return data
}
