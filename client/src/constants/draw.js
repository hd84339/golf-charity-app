/** Prize pool distribution per PRD Section 07 */
export const PRIZE_POOL = {
  FIVE_MATCH:  { label: '5-Number Match', share: 0.40, rollover: true },
  FOUR_MATCH:  { label: '4-Number Match', share: 0.35, rollover: false },
  THREE_MATCH: { label: '3-Number Match', share: 0.25, rollover: false },
}

export const DRAW_TYPES = {
  RANDOM:      'random',
  ALGORITHMIC: 'algorithmic',
}

export const DRAW_STATUS = {
  PENDING:   'pending',
  SIMULATED: 'simulated',
  PUBLISHED: 'published',
}
