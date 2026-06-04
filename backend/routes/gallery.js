const { Router } = require('express')
const { getTextData, getImageData, getVideoData } = require('../controllers/gallery_controller')

const router = Router()
router.get('/gallery/text', getTextData)
router.get('/gallery/images', getImageData)
router.get('/gallery/videos', getVideoData)

module.exports = router
