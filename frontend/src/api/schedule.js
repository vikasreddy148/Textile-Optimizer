import api from './axios'

export const optimizeSchedule = () => api.post('/schedule/optimize')
export const getOptimizedSchedule = () => api.get('/schedule')
