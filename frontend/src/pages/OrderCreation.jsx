import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import OrderForm from '../components/OrderForm'
import OrderList from '../components/OrderList'
import OrderEditModal from '../components/OrderEditModal'
import { createOrder, getAllOrders, updateOrder, deleteOrder } from '../api/orders'

export default function OrderCreation() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [listLoading, setListLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingOrder, setEditingOrder] = useState(null)
  const [updateLoading, setUpdateLoading] = useState(false)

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

  const handleUpdate = async (id, payload) => {
    setUpdateLoading(true)
    setError(null)
    try {
      await updateOrder(id, payload)
      setEditingOrder(null)
      await fetchOrders()
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors
        ? Object.values(err.response.data.errors || {}).join(', ')
        : 'Failed to update order'
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg))
    } finally {
      setUpdateLoading(false)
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
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50/20 to-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-stone-900 tracking-tight">
              Create Orders
            </h1>
            <p className="mt-1 text-stone-600">
              Add fabric dyeing orders with color, quantity, deadline, and priority.
            </p>
          </div>
          <Link
            to="/schedule"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-800 text-white font-medium hover:bg-stone-700 transition-colors text-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            View Schedule
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200/80 flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-red-800">Error</p>
              <p className="text-red-700 text-sm mt-0.5">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="space-y-8">
          <OrderForm onSubmit={handleCreate} loading={loading} />
          <OrderList orders={orders} onDelete={handleDelete} onEdit={setEditingOrder} loading={listLoading} />
        </div>

        {editingOrder && (
          <OrderEditModal
            order={editingOrder}
            onClose={() => setEditingOrder(null)}
            onSubmit={handleUpdate}
            loading={updateLoading}
          />
        )}
      </div>
    </div>
  )
}
