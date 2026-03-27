import { Router } from 'express'
import { protect } from '../middleware/authMiddleware.js'
import supabase from '../config/db.js'
import { createError } from '../middleware/errorMiddleware.js'

const router = Router()

router.use(protect)

/** Update own profile */
router.put('/me', async (req, res, next) => {
  try {
    const { fullName } = req.body
    const { data, error } = await supabase
      .from('users')
      .update({ full_name: fullName })
      .eq('id', req.user.id)
      .select('id, full_name, email')
      .single()
    if (error) throw createError('Update failed', 500)
    res.json({ success: true, user: data })
  } catch (err) { next(err) }
})

/** Upload winner proof screenshot (URL from client-side upload) */
router.post('/winner-proof', async (req, res, next) => {
  try {
    const { winnerId, proofUrl } = req.body
    const { data, error } = await supabase
      .from('winners')
      .update({ proof_url: proofUrl, status: 'proof_submitted' })
      .eq('id', winnerId)
      .eq('user_id', req.user.id) // ownership check
      .select()
      .single()
    if (error || !data) throw createError('Winner record not found', 404)
    res.json({ success: true, winner: data })
  } catch (err) { next(err) }
})

export default router
