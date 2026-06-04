const { Router } = require('express')
const { proxyChat } = require('../controllers/chat_controller')

const router = Router()
router.post('/chat', proxyChat)

module.exports = router
