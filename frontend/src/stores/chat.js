import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { sendChatMessageStream } from '@/api/chat'
import { generateId } from '@/utils/helpers'

const MAX_CONVERSATIONS = 50
const STORAGE_KEY = 'app_conversations'

export const useChatStore = defineStore('chat', () => {
  const conversations = ref([])
  const activeConversationId = ref(null)
  const isStreaming = ref(false)
  const abortController = ref(null)

  const activeConversation = computed(() =>
    conversations.value.find(c => c.id === activeConversationId.value) || null
  )

  const conversationList = computed(() =>
    [...conversations.value].sort((a, b) => b.updatedAt - a.updatedAt)
  )

  function loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        conversations.value = data.conversations || []
        activeConversationId.value = data.activeConversationId || null
      }
    } catch (e) {
      console.error('Failed to load conversations', e)
    }
  }

  function saveToStorage() {
    try {
      // Limit conversations stored
      const toSave = conversations.value.slice(0, MAX_CONVERSATIONS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        conversations: toSave,
        activeConversationId: activeConversationId.value
      }))
    } catch (e) {
      console.error('Failed to save conversations', e)
    }
  }

  function createConversation(title = '新对话') {
    const conv = {
      id: generateId(),
      title,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    conversations.value.unshift(conv)
    activeConversationId.value = conv.id
    saveToStorage()
    return conv
  }

  function deleteConversation(id) {
    const idx = conversations.value.findIndex(c => c.id === id)
    if (idx !== -1) {
      conversations.value.splice(idx, 1)
      if (activeConversationId.value === id) {
        activeConversationId.value = conversations.value.length > 0
          ? conversations.value[0].id
          : null
      }
      saveToStorage()
    }
  }

  function setActiveConversation(id) {
    activeConversationId.value = id
    saveToStorage()
  }

  function ensureActiveConversation() {
    if (!activeConversationId.value || !conversations.value.find(c => c.id === activeConversationId.value)) {
      createConversation()
    }
  }

  async function sendMessage(content) {
    ensureActiveConversation()
    const conv = activeConversation.value
    if (!conv || !content.trim() || isStreaming.value) return

    // Add user message
    const userMessage = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: Date.now()
    }
    conv.messages.push(userMessage)

    // Update conversation title from first message
    if (conv.messages.filter(m => m.role === 'user').length === 1) {
      conv.title = content.trim().slice(0, 40) + (content.trim().length > 40 ? '...' : '')
    }

    // Add assistant placeholder
    const assistantMessage = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: Date.now()
    }
    conv.messages.push(assistantMessage)
    conv.updatedAt = Date.now()

    // Build messages for API (role + content only)
    const apiMessages = conv.messages
      .filter(m => m.role === 'user' || (m.role === 'assistant' && m.content))
      .map(m => ({ role: m.role, content: m.content }))
    // The last message is the empty assistant placeholder, remove it
    if (apiMessages.length > 0 && apiMessages[apiMessages.length - 1].content === '') {
      apiMessages.pop()
    }

    isStreaming.value = true
    const controller = new AbortController()
    abortController.value = controller

    try {
      const response = await sendChatMessageStream(
        apiMessages,
        {},
        controller.signal
      )

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed || !trimmed.startsWith('data: ')) continue

          const dataStr = trimmed.slice(6)
          if (dataStr === '[DONE]') continue

          try {
            const parsed = JSON.parse(dataStr)
            const delta = parsed.choices?.[0]?.delta?.content
            if (delta) {
              assistantMessage.content += delta
            }
          } catch (e) {
            // Skip unparseable chunks
          }
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        assistantMessage.content += '\n\n*[已停止生成]*'
      } else {
        assistantMessage.content = `Error: ${error.message}`
      }
    } finally {
      isStreaming.value = false
      abortController.value = null
      conv.updatedAt = Date.now()
      saveToStorage()
    }
  }

  function stopGeneration() {
    if (abortController.value) {
      abortController.value.abort()
    }
  }

  function clearCurrentConversation() {
    if (activeConversationId.value) {
      const conv = activeConversation.value
      if (conv) {
        conv.messages = []
        conv.updatedAt = Date.now()
        saveToStorage()
      }
    }
  }

  // Init
  loadFromStorage()

  return {
    conversations,
    activeConversationId,
    isStreaming,
    activeConversation,
    conversationList,
    loadFromStorage,
    saveToStorage,
    createConversation,
    deleteConversation,
    setActiveConversation,
    ensureActiveConversation,
    sendMessage,
    stopGeneration,
    clearCurrentConversation
  }
})
