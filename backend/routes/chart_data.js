const { Router } = require('express')
const { getChartData } = require('../controllers/chart_controller')

const router = Router()
router.get('/chart-data', getChartData)

module.exports = router
