const express = require('express')
const cors = require('cors')

const requestLogger = require('./middleware/request_logger')
const errorHandler = require('./middleware/error_handler')

const statsRoutes = require('./routes/stats')
const chartDataRoutes = require('./routes/chart_data')
const galleryRoutes = require('./routes/gallery')
const chatRoutes = require('./routes/chat')
const staticFileRoutes = require('./routes/static_files')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(requestLogger)

// Routes — all mounted under /api
app.use('/api', statsRoutes)
app.use('/api', chartDataRoutes)
app.use('/api', galleryRoutes)
app.use('/api', chatRoutes)
app.use('/api', staticFileRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: Date.now(),
    uptime: process.uptime()
  })
})

// 404 for unmatched API routes
app.all('/api/{*path}', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' })
})

// Global error handler
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`[Backend] Server running at http://localhost:${PORT}`)
  console.log(`[Backend] Health check: http://localhost:${PORT}/api/health`)
})
