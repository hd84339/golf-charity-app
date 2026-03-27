import { Router } from 'express'
import drawController from '../controllers/drawController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

// Public: published draw results
router.get('/', drawController.getDraws)

// Subscriber: their participation (extend as needed)
router.get('/my-entries', protect, async (req, res) => {
  // TODO: return draws the current user was entered in
  res.json({ success: true, entries: [] })
})

export default router
