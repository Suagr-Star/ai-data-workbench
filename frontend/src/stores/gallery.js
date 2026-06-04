import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import { fetchTextData, fetchImageData, fetchVideoData } from '@/api/gallery'

export const useGalleryStore = defineStore('gallery', () => {
  const textData = ref([])
  const imageData = ref([])
  const videoData = ref([])
  const activeTab = ref('text')
  const loading = reactive({ text: false, images: false, videos: false })
  const error = ref(null)

  async function loadTextData(params = {}) {
    loading.text = true
    error.value = null
    try {
      const data = await fetchTextData(params)
      textData.value = data.items || data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.text = false
    }
  }

  async function loadImageData(params = {}) {
    loading.images = true
    error.value = null
    try {
      const data = await fetchImageData(params)
      imageData.value = data.items || data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.images = false
    }
  }

  async function loadVideoData(params = {}) {
    loading.videos = true
    error.value = null
    try {
      const data = await fetchVideoData(params)
      videoData.value = data.items || data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.videos = false
    }
  }

  function setActiveTab(tab) {
    activeTab.value = tab
  }

  return {
    textData,
    imageData,
    videoData,
    activeTab,
    loading,
    error,
    loadTextData,
    loadImageData,
    loadVideoData,
    setActiveTab
  }
})
