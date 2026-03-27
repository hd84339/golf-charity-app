import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

const SCORE_MIN = 1
const SCORE_MAX = 45
const DRAW_SIZE = 5  // 5 numbers drawn per round

// ── Prize pool shares (PRD §07) ────────────────────────────────────
const POOL_SHARE = { FIVE: 0.40, FOUR: 0.35, THREE: 0.25 }

// ── Draw logic ─────────────────────────────────────────────────────

/**
 * Generate 5 random Stableford numbers (1–45, no duplicates).
 */
const randomDraw = () => {
  const pool = Array.from({ length: SCORE_MAX }, (_, i) => i + 1)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, DRAW_SIZE).sort((a, b) => a - b)
}

/**
 * Algorithmic draw: weight numbers by frequency in current user scores.
 * Numbers that appear more often have a higher chance of being drawn.
 */
const algorithmicDraw = async () => {
  const { data: scores } = await supabase
    .from('scores')
    .select('score')

  const freq = {}
  for (let i = SCORE_MIN; i <= SCORE_MAX; i++) freq[i] = 1 // base weight

  scores?.forEach(({ score }) => { freq[score] = (freq[score] || 1) + 2 })

  // Build weighted pool
  const weighted = []
  Object.entries(freq).forEach(([num, weight]) => {
    for (let w = 0; w < weight; w++) weighted.push(Number(num))
  })

  // Shuffle and pick 5 unique numbers
  const chosen = new Set()
  let attempts = 0
  while (chosen.size < DRAW_SIZE && attempts < 1000) {
    chosen.add(weighted[Math.floor(Math.random() * weighted.length)])
    attempts++
  }

  // Fallback if something goes wrong
  while (chosen.size < DRAW_SIZE) {
    chosen.add(Math.floor(Math.random() * SCORE_MAX) + 1)
  }

  return [...chosen].sort((a, b) => a - b)
}

// ── Match checking ─────────────────────────────────────────────────

/**
 * Count how many of a user's scores match the drawn numbers.
 * Uses the user's latest 5 scores.
 */
const countMatches = (userScores, drawnNumbers) => {
  const drawnSet = new Set(drawnNumbers)
  return userScores.filter(s => drawnSet.has(s.score)).length
}

// ── Prize pool calculation ─────────────────────────────────────────

export const calculatePrizePools = (totalPool, jackpotCarryover = 0) => ({
  five:   parseFloat((totalPool * POOL_SHARE.FIVE  + jackpotCarryover).toFixed(2)),
  four:   parseFloat((totalPool * POOL_SHARE.FOUR).toFixed(2)),
  three:  parseFloat((totalPool * POOL_SHARE.THREE).toFixed(2)),
})

// ── Core draw runner ───────────────────────────────────────────────

/**
 * Run a draw (simulation or official).
 * @param {'random'|'algorithmic'} type
 * @param {boolean} publish - false = simulation only
 * @param {number} jackpotCarryover
 */
export const runDraw = async ({ type = 'random', publish = false, jackpotCarryover = 0 }) => {
  // 1. Generate winning numbers
  const drawnNumbers = type === 'algorithmic'
    ? await algorithmicDraw()
    : randomDraw()

  // 2. Fetch all active subscribers with their scores
  const { data: users, error: usersErr } = await supabase
    .from('users')
    .select('id, scores(*)')
    .eq('is_subscribed', true)

  if (usersErr) throw createError('Failed to fetch subscribers', 500)

  // 3. Find winners per tier
  const fiveMatchers  = []
  const fourMatchers  = []
  const threeMatchers = []

  users.forEach(user => {
    const matches = countMatches(user.scores || [], drawnNumbers)
    if (matches === 5) fiveMatchers.push(user.id)
    else if (matches === 4) fourMatchers.push(user.id)
    else if (matches === 3) threeMatchers.push(user.id)
  })

  // 4. Calculate total pool (£1 per active subscriber as base)
  const totalPool = users.length // replace with real subscription $ logic
  const pools     = calculatePrizePools(totalPool, jackpotCarryover)

  // 5. Split prizes among multiple winners
  const splitPrize = (pool, count) => count ? parseFloat((pool / count).toFixed(2)) : 0

  const results = {
    drawnNumbers,
    type,
    totalSubscribers: users.length,
    pools,
    jackpotRolled: fiveMatchers.length === 0,
    winners: {
      five:  { userIds: fiveMatchers,  prizeEach: splitPrize(pools.five,  fiveMatchers.length) },
      four:  { userIds: fourMatchers,  prizeEach: splitPrize(pools.four,  fourMatchers.length) },
      three: { userIds: threeMatchers, prizeEach: splitPrize(pools.three, threeMatchers.length) },
    },
  }

  // 6. Persist if publishing
  if (publish) {
    const month = new Date().toISOString().slice(0, 7) // 'YYYY-MM'
    const { data: draw, error: drawErr } = await supabase
      .from('draws')
      .insert({
        month,
        drawn_numbers: drawnNumbers,
        draw_type: type,
        total_pool: totalPool,
        jackpot_carryover: jackpotCarryover,
        jackpot_rolled: results.jackpotRolled,
        status: 'published',
      })
      .select()
      .single()

    if (drawErr) throw createError('Failed to save draw', 500)

    // Persist winners
    const winnerRows = [
      ...fiveMatchers.map(uid  => ({ draw_id: draw.id, user_id: uid, tier: 5, prize_amount: results.winners.five.prizeEach,  status: 'pending' })),
      ...fourMatchers.map(uid  => ({ draw_id: draw.id, user_id: uid, tier: 4, prize_amount: results.winners.four.prizeEach,  status: 'pending' })),
      ...threeMatchers.map(uid => ({ draw_id: draw.id, user_id: uid, tier: 3, prize_amount: results.winners.three.prizeEach, status: 'pending' })),
    ]

    if (winnerRows.length) {
      await supabase.from('winners').insert(winnerRows)
    }

    return { ...results, drawId: draw.id }
  }

  return results // simulation — not persisted
}
