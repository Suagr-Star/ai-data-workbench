import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchStats, fetchChartData } from '@/api/dashboard'

export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref(null)
  const chartData = ref({ line: null, bar: null, pie: null })
  const loading = ref(false)
  const error = ref(null)

  const isLoading = computed(() => loading.value)

  async function loadStats() {
    try {
      const data = await fetchStats()
      stats.value = data
    } catch (err) {
      error.value = err.message
    }
  }

  async function loadChartData(type) {
    try {
      const data = await fetchChartData(type)
      chartData.value[type] = data
    } catch (err) {
      error.value = err.message
    }
  }

  async function refreshAll() {
    loading.value = true
    error.value = null
    try {
      await Promise.all([
        loadStats(),
        loadChartData('line'),
        loadChartData('bar'),
        loadChartData('pie')
      ])
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    stats,
    chartData,
    loading,
    error,
    isLoading,
    loadStats,
    loadChartData,
    refreshAll
  }
})
