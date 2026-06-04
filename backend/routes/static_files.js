const { Router } = require('express')
const path = require('path')

const router = Router()
const publicDir = path.join(__dirname, '..', 'public')

// Serve static files from public directory
router.use('/images', require('express').static(path.join(publicDir, 'images')))
router.use('/videos', require('express').static(path.join(publicDir, 'videos')))

module.exports = router
