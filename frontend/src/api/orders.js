import api from './axios'

export const createOrder = (data) => api.post('/orders', data)
export const getAllOrders = () => api.get('/orders')
export const deleteOrder = (id) => api.delete(`/orders/${id}`)
