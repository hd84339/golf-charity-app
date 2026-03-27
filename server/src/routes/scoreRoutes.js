import { Router } from 'express'
import scoreController from '../controllers/scoreController.js'
import { protect, requireSubscription } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, requireSubscription)

router.get('/',         scoreController.getScores)
router.post('/',        scoreController.addScore)
router.put('/:id',      scoreController.updateScore)

export default router
