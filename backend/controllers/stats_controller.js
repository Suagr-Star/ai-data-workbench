const path = require('path')
const fs = require('fs')

const statsPath = path.join(__dirname, '..', 'data', 'stats.json')

exports.getStats = (req, res, next) => {
  try {
    const raw = fs.readFileSync(statsPath, 'utf-8')
    res.json(JSON.parse(raw))
  } catch (err) {
    next(err)
  }
}
