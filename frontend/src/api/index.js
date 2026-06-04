import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useSettingsStore } from '@/stores/settings'

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' }
})

// Request interceptor — reads decrypted API key from Pinia store
apiClient.interceptors.request.use(
  (config) => {
    try {
      const store = useSettingsStore()
      if (store.apiKey) {
        config.headers['Authorization'] = `Bearer ${store.apiKey}`
      }
    } catch (e) { /* store not available yet */ }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let message = '未知错误'
    if (!error.response) {
      message = '网络错误，请检查网络连接'
    } else {
      const { status } = error.response
      if (status === 401) message = 'API Key 无效或未授权'
      else if (status === 404) message = '请求的资源不存在'
      else if (status === 500) message = '服务器错误，请稍后重试'
      else message = `错误 ${status}: ${error.response.data?.message || '未知'}`
    }
    ElMessage.error(message)
    return Promise.reject({ message, status: error.response?.status, originalError: error })
  }
)

export default apiClient
