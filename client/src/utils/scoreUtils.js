/**
 * Score utilities — Stableford rolling-5 logic
 * Valid range: 1–45
 */

export const SCORE_MIN = 1
export const SCORE_MAX = 45
export const MAX_SCORES = 5

/** Validate a single Stableford score */
export const isValidScore = (score) => {
  const n = Number(score)
  return Number.isInteger(n) && n >= SCORE_MIN && n <= SCORE_MAX
}

/**
 * Given existing scores (sorted newest first) and a new score,
 * return the updated array respecting the rolling-5 rule.
 * Oldest entry is dropped when capacity is exceeded.
 */
export const addRollingScore = (existingScores, newScore) => {
  const updated = [newScore, ...existingScores]
  return updated.slice(0, MAX_SCORES)
}

/** Sort scores newest first by playedAt date */
export const sortByDate = (scores) =>
  [...scores].sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt))

/** Calculate average of user's stored scores */
export const averageScore = (scores) => {
  if (!scores.length) return 0
  return (scores.reduce((sum, s) => sum + s.score, 0) / scores.length).toFixed(1)
}
