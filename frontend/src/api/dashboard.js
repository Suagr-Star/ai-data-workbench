import apiClient from './index'

export const fetchStats = () => apiClient.get('/stats')

export const fetchChartData = (type) => apiClient.get('/chart-data', { params: { type } })
