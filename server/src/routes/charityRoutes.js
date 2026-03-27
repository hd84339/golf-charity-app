import { Router } from 'express'
import charityController from '../controllers/charityController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/',           charityController.getAll)
router.get('/:id',        charityController.getById)
router.post('/select',    protect, charityController.selectCharity)

export default router
