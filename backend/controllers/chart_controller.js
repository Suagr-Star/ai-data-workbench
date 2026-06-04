const path = require('path')
const fs = require('fs')

const chartPath = path.join(__dirname, '..', 'data', 'chart_data.json')

exports.getChartData = (req, res, next) => {
  try {
    const raw = fs.readFileSync(chartPath, 'utf-8')
    const allData = JSON.parse(raw)
    const type = req.query.type

    if (!type) {
      return res.status(400).json({ error: 'Missing query parameter: type (line|bar|pie)' })
    }

    const data = allData[type]
    if (!data) {
      return res.status(400).json({ error: `Invalid type: ${type}. Must be one of: line, bar, pie` })
    }

    // Optional date range filtering
    const { startDate, endDate } = req.query
    if (startDate || endDate) {
      // For demo purposes, return data with a filter note
      return res.json({ ...data, _filtered: { startDate: startDate || 'any', endDate: endDate || 'any' } })
    }

    res.json(data)
  } catch (err) {
    next(err)
  }
}
