import apiClient from './index'

export const fetchTextData = (params = {}) => apiClient.get('/gallery/text', { params })

export const fetchImageData = (params = {}) => apiClient.get('/gallery/images', { params })

export const fetchVideoData = (params = {}) => apiClient.get('/gallery/videos', { params })
