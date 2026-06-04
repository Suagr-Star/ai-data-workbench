exports.proxyChat = async (req, res, next) => {
  try {
    const { messages, model = 'deepseek-chat', temperature = 0.7, max_tokens = 2048, stream = true } = req.body

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Missing or invalid messages array' })
    }

    const apiKey = req.headers.authorization?.replace('Bearer ', '')
    if (!apiKey) {
      return res.status(401).json({ error: 'Missing API key. Set it in Settings.' })
    }

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens,
        stream
      })
    })

    if (!response.ok) {
      const errorBody = await response.text()
      let errorMessage = `DeepSeek API error: HTTP ${response.status}`
      try {
        const errJson = JSON.parse(errorBody)
        errorMessage = errJson.error?.message || errorMessage
      } catch (e) { /* use default */ }
      return res.status(response.status).json({ error: errorMessage })
    }

    if (!stream) {
      const data = await response.json()
      return res.json(data)
    }

    // SSE streaming
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no')

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    const pump = async () => {
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) {
            res.write('data: [DONE]\n\n')
            res.end()
            break
          }

          const chunk = decoder.decode(value, { stream: true })
          // Forward the raw SSE chunks directly
          res.write(chunk)
        }
      } catch (err) {
        console.error('Stream read error:', err)
        res.end()
      }
    }

    pump()

    req.on('close', () => {
      reader.cancel().catch(() => {})
    })

  } catch (err) {
    next(err)
  }
}
