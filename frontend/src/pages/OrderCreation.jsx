import { useState, useEffect } from 'react'
import OrderForm from '../components/OrderForm'
import OrderList from '../components/OrderList'
import { createOrder, getAllOrders, deleteOrder } from '../api/orders'

export default function OrderCreation() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [listLoading, setListLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchOrders = async () => {
    setListLoading(true)
    try {
      const { data } = await getAllOrders()
      setOrders(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders')
    } finally {
      setListLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleCreate = async (payload) => {
    setLoading(true)
    setError(null)
    try {
      await createOrder(payload)
      await fetchOrders()
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors
        ? Object.values(err.response.data.errors || {}).join(', ')
        : 'Failed to create order'
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg))
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteOrder(id)
      await fetchOrders()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete order')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-stone-900">Order Management</h1>
        <p className="text-stone-600 mt-2">Create and manage fabric dyeing orders.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-8">
        <OrderForm onSubmit={handleCreate} loading={loading} />
        <OrderList orders={orders} onDelete={handleDelete} loading={listLoading} />
      </div>
    </div>
  )
}
