import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import authRoutes        from './routes/authRoutes.js'
import userRoutes        from './routes/userRoutes.js'
import scoreRoutes       from './routes/scoreRoutes.js'
import drawRoutes        from './routes/drawRoutes.js'
import paymentRoutes     from './routes/paymentRoutes.js'
import charityRoutes     from './routes/charityRoutes.js'
import adminRoutes       from './routes/adminRoutes.js'
import { errorHandler } from './middleware/errorMiddleware.js'

const app = express()

// ── Security & logging ─────────────────────────────────────────────
app.use(helmet())
app.use(morgan('dev'))
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))

// ── Stripe webhook needs raw body — must come BEFORE express.json() ─
import paymentController from './controllers/paymentController.js'
app.post(
  '/api/payments/webhook',
  express.raw({ type: 'application/json' }),
  paymentController.handleWebhook
)

// ── Body parsing ───────────────────────────────────────────────────
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// ── Routes ─────────────────────────────────────────────────────────
app.use('/api/auth',     authRoutes)
app.use('/api/users',    userRoutes)
app.use('/api/scores',   scoreRoutes)
app.use('/api/draws',    drawRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/charities', charityRoutes)
app.use('/api/admin',    adminRoutes)

// ── Health check ───────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

// ── Global error handler ───────────────────────────────────────────
app.use(errorHandler)

export default app
