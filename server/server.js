import 'dotenv/config'
import app from './src/app.js'
import { initDrawJob } from './src/jobs/drawJob.js'

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV}]`)
  initDrawJob()
})
