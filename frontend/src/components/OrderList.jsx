import { useState } from 'react'

const colorFamilyStyles = {
  WHITE: 'bg-stone-100 text-stone-800 border-stone-200',
  LIGHT: 'bg-amber-100 text-amber-900 border-amber-200',
  MEDIUM: 'bg-amber-200/80 text-amber-950 border-amber-300',
  DARK: 'bg-stone-600 text-stone-100 border-stone-500',
  BLACK: 'bg-stone-900 text-stone-100 border-stone-800',
}

const orderTypeStyles = {
  RUSH: 'bg-red-500/10 text-red-700 border-red-200',
  STANDARD: 'bg-blue-500/10 text-blue-700 border-blue-200',
  BULK: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
}

const deadlineRowStyles = {
  OVERDUE: 'bg-red-50/60 border-l-4 border-l-red-500',
  APPROACHING: 'bg-amber-50/60 border-l-4 border-l-amber-500',
}

export default function OrderList({ orders, onDelete, onEdit, loading }) {
  const [deletingId, setDeletingId] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleDeleteClick = (id) => {
    setConfirmDelete(confirmDelete === id ? null : id)
  }

  const handleDeleteConfirm = async (id) => {
    setDeletingId(id)
    setConfirmDelete(null)
    await onDelete(id)
    setDeletingId(null)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    const d = new Date(dateStr)
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 p-16 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-stone-500 font-medium">Loading orders...</p>
      </div>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 p-16 text-center">
        <div className="w-20 h-20 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-display font-semibold text-stone-800">No orders yet</h3>
        <p className="mt-2 text-stone-500 max-w-sm mx-auto">
          Create your first fabric order using the form above to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 overflow-hidden">
      <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/80 flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-stone-800">All orders</h3>
        <span className="text-sm text-stone-500 font-medium">{orders.length} order{orders.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-stone-50/50 text-stone-600 text-left text-sm">
              <th className="px-6 py-4 font-semibold">Order</th>
              <th className="px-6 py-4 font-semibold">Color</th>
              <th className="px-6 py-4 font-semibold">Family</th>
              <th className="px-6 py-4 font-semibold">Qty</th>
              <th className="px-6 py-4 font-semibold">Type</th>
              <th className="px-6 py-4 font-semibold">Deadline</th>
              <th className="px-6 py-4 font-semibold w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const rowAlertClass = deadlineRowStyles[order.deadlineStatus] || ''
              return (
              <tr
                key={order.id}
                className={`border-t border-stone-100 hover:bg-amber-50/30 transition-colors group ${rowAlertClass}`}
              >
                <td className="px-6 py-4">
                  <span className="font-semibold text-stone-900">{order.orderName}</span>
                </td>
                <td className="px-6 py-4 text-stone-600">{order.color}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold border ${colorFamilyStyles[order.colorFamily] || 'bg-stone-200'}`}
                  >
                    {order.colorFamily}
                  </span>
                </td>
                <td className="px-6 py-4 text-stone-600 font-medium">{order.quantity} m</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold border ${orderTypeStyles[order.orderType] || 'bg-stone-200'}`}
                  >
                    {order.orderType}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-sm ${order.deadlineStatus === 'OVERDUE' ? 'text-red-600 font-semibold' : order.deadlineStatus === 'APPROACHING' ? 'text-amber-700 font-medium' : 'text-stone-600'}`}>
                    {formatDate(order.deadline)}
                    {order.deadlineStatus === 'OVERDUE' && (
                      <span className="ml-1 text-xs font-semibold text-red-600">(Overdue)</span>
                    )}
                    {order.deadlineStatus === 'APPROACHING' && (
                      <span className="ml-1 text-xs font-semibold text-amber-600">(Within 24h)</span>
                    )}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="relative flex items-center gap-1">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(order)}
                        className="p-2 rounded-lg text-stone-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                        title="Edit order"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    )}
                    {confirmDelete === order.id ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleDeleteConfirm(order.id)}
                          disabled={deletingId === order.id}
                          className="px-2 py-1 text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmDelete(null)}
                          className="px-2 py-1 text-xs font-semibold text-stone-600 bg-stone-100 rounded-lg hover:bg-stone-200"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleDeleteClick(order.id)}
                        disabled={deletingId === order.id}
                        className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                        title="Delete order"
                      >
                        {deletingId === order.id ? (
                          <span className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin inline-block" />
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        )}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
    </div>
  )
}
