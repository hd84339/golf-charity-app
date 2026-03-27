import cron from 'node-cron'
import supabase from '../config/db.js'
import { runDraw } from '../services/drawService.js'

/**
 * Monthly draw cron — runs on the 1st of every month at 00:00 UTC.
 * Reads jackpot carryover from the previous month's draw (if no 5-match winner).
 */
export const initDrawJob = () => {
  cron.schedule('0 0 1 * *', async () => {
    console.log('🎯 Monthly draw job triggered...')
    try {
      // Fetch jackpot carryover from previous draw
      const { data: lastDraw } = await supabase
        .from('draws')
        .select('jackpot_rolled, pools')
        .eq('status', 'published')
        .order('month', { ascending: false })
        .limit(1)
        .single()

      const jackpotCarryover = lastDraw?.jackpot_rolled
        ? (lastDraw.pools?.five || 0)
        : 0

      const result = await runDraw({
        type: 'random', // configurable: pull from settings table if needed
        publish: true,
        jackpotCarryover,
      })

      console.log(`✅ Draw published for ${new Date().toISOString().slice(0, 7)}`, {
        drawnNumbers: result.drawnNumbers,
        totalWinners: Object.values(result.winners).reduce((s, t) => s + t.userIds.length, 0),
        jackpotRolled: result.jackpotRolled,
      })
    } catch (err) {
      console.error('❌ Monthly draw job failed:', err)
    }
  }, {
    timezone: 'UTC',
  })

  console.log('⏰ Monthly draw cron registered (1st of each month, 00:00 UTC)')
}
