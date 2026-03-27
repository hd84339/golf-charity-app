import { Router } from 'express'
import paymentController from '../controllers/paymentController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

// Webhook is registered separately in app.js (needs raw body)
router.post('/create-checkout-session', protect, paymentController.createSession)
router.get('/subscription',             protect, paymentController.getSubscription)
router.post('/cancel',                  protect, paymentController.cancel)

export default router
