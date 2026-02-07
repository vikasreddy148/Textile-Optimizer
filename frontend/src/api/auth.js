import api from './axios'

export const login = (data) => api.post('/auth/login', data)
export const signup = (data) => api.post('/auth/signup', data)
export const googleAuth = (credential) => api.post('/auth/google', { credential })
export const getMe = () => api.get('/auth/me')
