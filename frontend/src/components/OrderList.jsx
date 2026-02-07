import { useState } from 'react'

const colorFamilyBg = {
  WHITE: 'bg-stone-100 text-stone-800',
  LIGHT: 'bg-amber-100 text-amber-900',
  MEDIUM: 'bg-amber-200 text-amber-950',
  DARK: 'bg-stone-700 text-stone-100',
  BLACK: 'bg-stone-900 text-stone-100',
}

const orderTypeBadge = {
  RUSH: 'bg-red-100 text-red-800',
  STANDARD: 'bg-blue-100 text-blue-800',
  BULK: 'bg-green-100 text-green-800',
}

export default function OrderList({ orders, onDelete, loading }) {
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id) => {
    setDeletingId(id)
    await onDelete(id)
    setDeletingId(null)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleString()
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 border border-stone-200 flex justify-center">
        <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 border border-stone-200 text-center text-stone-500">
        No orders yet. Create one to get started.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-stone-200 bg-stone-50">
        <h3 className="text-lg font-display font-semibold text-stone-800">All Orders</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-stone-100 text-stone-700 text-left text-sm">
              <th className="px-6 py-3 font-medium">Order</th>
              <th className="px-6 py-3 font-medium">Color</th>
              <th className="px-6 py-3 font-medium">Family</th>
              <th className="px-6 py-3 font-medium">Quantity</th>
              <th className="px-6 py-3 font-medium">Type</th>
              <th className="px-6 py-3 font-medium">Deadline</th>
              <th className="px-6 py-3 font-medium w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-stone-200 hover:bg-stone-50 transition-colors"
              >
                <td className="px-6 py-3 font-medium text-stone-800">{order.orderName}</td>
                <td className="px-6 py-3 text-stone-600">{order.color}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${colorFamilyBg[order.colorFamily] || 'bg-stone-200'}`}
                  >
                    {order.colorFamily}
                  </span>
                </td>
                <td className="px-6 py-3 text-stone-600">{order.quantity} m</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${orderTypeBadge[order.orderType] || 'bg-stone-200'}`}
                  >
                    {order.orderType}
                  </span>
                </td>
                <td className="px-6 py-3 text-stone-600 text-sm">{formatDate(order.deadline)}</td>
                <td className="px-6 py-3">
                  <button
                    onClick={() => handleDelete(order.id)}
                    disabled={deletingId === order.id}
                    className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                  >
                    {deletingId === order.id ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
