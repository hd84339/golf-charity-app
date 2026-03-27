import { PRIZE_POOL } from '../constants/draw'

/**
 * Calculate the prize pool amounts for a given month.
 * @param {number} totalPoolAmount - Total funds available (e.g. from subscriptions)
 * @param {number} jackpotCarryover - Rolled-over jackpot from previous month
 */
export const calculatePrizePools = (totalPoolAmount, jackpotCarryover = 0) => {
  const fiveMatchPool  = totalPoolAmount * PRIZE_POOL.FIVE_MATCH.share  + jackpotCarryover
  const fourMatchPool  = totalPoolAmount * PRIZE_POOL.FOUR_MATCH.share
  const threeMatchPool = totalPoolAmount * PRIZE_POOL.THREE_MATCH.share

  return {
    fiveMatch:  parseFloat(fiveMatchPool.toFixed(2)),
    fourMatch:  parseFloat(fourMatchPool.toFixed(2)),
    threeMatch: parseFloat(threeMatchPool.toFixed(2)),
  }
}

/**
 * Split a prize tier equally among multiple winners.
 * @param {number} poolAmount
 * @param {number} winnerCount
 */
export const splitPrize = (poolAmount, winnerCount) => {
  if (!winnerCount) return 0
  return parseFloat((poolAmount / winnerCount).toFixed(2))
}
