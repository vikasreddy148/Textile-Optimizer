import api from './axios'

export const createOrder = (data) => api.post('/orders', data)
export const getAllOrders = () => api.get('/orders')
export const updateOrder = (id, data) => api.put(`/orders/${id}`, data)
export const deleteOrder = (id) => api.delete(`/orders/${id}`)
