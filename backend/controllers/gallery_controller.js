const path = require('path')
const fs = require('fs')

const dataDir = path.join(__dirname, '..', 'data')

function readJSON(filename) {
  const raw = fs.readFileSync(path.join(dataDir, filename), 'utf-8')
  return JSON.parse(raw)
}

function paginate(items, page = 1, limit = 12) {
  const p = Math.max(1, parseInt(page) || 1)
  const l = Math.max(1, Math.min(100, parseInt(limit) || 12))
  const start = (p - 1) * l
  const slice = items.slice(start, start + l)
  return {
    items: slice,
    page: p,
    limit: l,
    total: items.length,
    totalPages: Math.ceil(items.length / l)
  }
}

exports.getTextData = (req, res, next) => {
  try {
    let data = readJSON('gallery_text.json')
    const { search, page, limit } = req.query

    if (search) {
      const q = search.toLowerCase()
      data = data.filter(item =>
        item.title?.toLowerCase().includes(q) ||
        item.content?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
      )
    }

    res.json(paginate(data, page, limit))
  } catch (err) {
    next(err)
  }
}

exports.getImageData = (req, res, next) => {
  try {
    const data = readJSON('gallery_images.json')
    const { page, limit } = req.query
    res.json(paginate(data, page, limit))
  } catch (err) {
    next(err)
  }
}

exports.getVideoData = (req, res, next) => {
  try {
    const data = readJSON('gallery_videos.json')
    const { page, limit } = req.query
    res.json(paginate(data, page, limit))
  } catch (err) {
    next(err)
  }
}
