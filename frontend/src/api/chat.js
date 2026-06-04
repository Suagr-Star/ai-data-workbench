import { useSettingsStore } from '@/stores/settings'

export const sendChatMessageStream = async (messages, options = {}, signal = null) => {
  const store = useSettingsStore()
  const apiKey = store.apiKey || ''

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      messages,
      model: options.model || store.model,
      temperature: options.temperature ?? store.temperature,
      max_tokens: options.maxTokens || store.maxTokens,
      stream: options.stream !== false
    }),
    signal
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: '对话请求失败' }))
    throw new Error(errorData.message || `HTTP ${response.status}`)
  }

  return response
}
