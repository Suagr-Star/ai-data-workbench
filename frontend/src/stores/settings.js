import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { encrypt, decrypt } from '@/utils/crypto'

export const useSettingsStore = defineStore('settings', () => {
  const STORAGE_KEY = 'app_settings_enc'

  const apiKey = ref('')
  const model = ref('deepseek-chat')
  const temperature = ref(0.7)
  const maxTokens = ref(2048)
  const loaded = ref(false)

  const hasApiKey = computed(() => apiKey.value.length > 0)

  async function loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        // Decrypt API key
        if (data.apiKeyEnc) {
          apiKey.value = await decrypt(data.apiKeyEnc)
        }
        model.value = data.model || 'deepseek-chat'
        temperature.value = data.temperature ?? 0.7
        maxTokens.value = data.maxTokens || 2048
      }
    } catch (e) {
      console.error('Failed to load settings', e)
    } finally {
      loaded.value = true
    }
  }

  async function saveToStorage() {
    try {
      const apiKeyEnc = apiKey.value ? await encrypt(apiKey.value) : ''
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        apiKeyEnc,
        model: model.value,
        temperature: temperature.value,
        maxTokens: maxTokens.value
      }))
    } catch (e) {
      console.error('Failed to save settings', e)
    }
  }

  async function setApiKey(key) {
    apiKey.value = key
    await saveToStorage()
  }

  async function updateSettings(settings) {
    if (settings.apiKey !== undefined) apiKey.value = settings.apiKey
    if (settings.model !== undefined) model.value = settings.model
    if (settings.temperature !== undefined) temperature.value = settings.temperature
    if (settings.maxTokens !== undefined) maxTokens.value = settings.maxTokens
    await saveToStorage()
  }

  // Async init — call on store creation
  loadFromStorage()

  return {
    apiKey,
    model,
    temperature,
    maxTokens,
    loaded,
    hasApiKey,
    loadFromStorage,
    saveToStorage,
    setApiKey,
    updateSettings
  }
})
