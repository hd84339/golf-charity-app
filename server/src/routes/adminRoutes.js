import { Router } from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'
import adminController from '../controllers/adminController.js'
import drawController from '../controllers/drawController.js'
import charityController from '../controllers/charityController.js'
import scoreController from '../controllers/scoreController.js'

const router = Router()

// All admin routes require auth + admin role
router.use(protect, adminOnly)

// ── Users ──────────────────────────────────────────────────────────
router.get('/users',          adminController.getUsers)
router.put('/users/:id',      adminController.updateUser)

// ── Scores (admin can edit any user's scores) ──────────────────────
router.put('/scores/:userId/:scoreId', async (req, res, next) => {
  req.user.id = req.params.userId // override to target user
  scoreController.updateScore(req, res, next)
})

// ── Draws ──────────────────────────────────────────────────────────
router.get('/draws',           drawController.adminGetDraws)
router.post('/draws/simulate', drawController.simulateDraw)
router.post('/draws/publish',  drawController.publishDraw)

// ── Charities ──────────────────────────────────────────────────────
router.post('/charities',      charityController.adminCreate)
router.put('/charities/:id',   charityController.adminUpdate)
router.delete('/charities/:id', charityController.adminDelete)

// ── Winners ────────────────────────────────────────────────────────
router.get('/winners',              adminController.getWinners)
router.put('/winners/:id/verify',   adminController.verifyWinner)
router.put('/winners/:id/mark-paid', adminController.markPaid)

// ── Reports ────────────────────────────────────────────────────────
router.get('/reports', adminController.getReports)

export default router
