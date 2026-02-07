import { useState, useEffect } from 'react'

const COLOR_FAMILIES = [
  { value: 'WHITE', label: 'White', color: 'from-stone-100 to-stone-200 border-stone-300' },
  { value: 'LIGHT', label: 'Light', color: 'from-amber-100 to-amber-200 border-amber-300' },
  { value: 'MEDIUM', label: 'Medium', color: 'from-amber-300 to-amber-400 border-amber-500' },
  { value: 'DARK', label: 'Dark', color: 'from-stone-600 to-stone-700 border-stone-600' },
  { value: 'BLACK', label: 'Black', color: 'from-stone-800 to-stone-900 border-stone-900' },
]

const ORDER_TYPES = [
  { value: 'RUSH', label: 'Rush', desc: '8–12 hrs', style: 'bg-red-500/10 text-red-700 border-red-200 hover:border-red-300' },
  { value: 'STANDARD', label: 'Standard', desc: '24–48 hrs', style: 'bg-blue-500/10 text-blue-700 border-blue-200 hover:border-blue-300' },
  { value: 'BULK', label: 'Bulk', desc: '48+ hrs', style: 'bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:border-emerald-300' },
]

function formatDeadlineForInput(deadline) {
  if (!deadline) return ''
  const d = new Date(deadline)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function OrderEditModal({ order, onClose, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    orderName: '',
    color: '',
    colorFamily: 'LIGHT',
    quantity: 100,
    deadline: '',
    orderType: 'STANDARD',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (order) {
      setFormData({
        orderName: order.orderName || '',
        color: order.color || '',
        colorFamily: order.colorFamily || 'LIGHT',
        quantity: order.quantity ?? 100,
        deadline: formatDeadlineForInput(order.deadline),
        orderType: order.orderType || 'STANDARD',
      })
      setErrors({})
    }
  }, [order])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseFloat(value) || 100 : value,
    }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!formData.orderName.trim()) newErrors.orderName = 'Order name is required'
    if (!formData.color.trim()) newErrors.color = 'Color is required'
    if (!formData.deadline) newErrors.deadline = 'Deadline is required'
    if (formData.quantity < 100) newErrors.quantity = 'Minimum quantity is 100 meters'
    if (formData.quantity > 1000) newErrors.quantity = 'Maximum quantity is 1000 meters'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const payload = {
      ...formData,
      deadline: new Date(formData.deadline).toISOString(),
    }
    onSubmit(order.id, payload)
  }

  if (!order) return null

  const minDate = new Date().toISOString().slice(0, 16)
  const inputBase = 'w-full px-4 py-3 rounded-xl border bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 transition-all'
  const inputError = 'border-red-400 bg-red-50/50 focus:ring-red-500/30 focus:border-red-400'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-white rounded-t-2xl">
          <h3 className="text-xl font-display font-semibold text-stone-900">Edit Order</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Order name</label>
              <input
                type="text"
                name="orderName"
                value={formData.orderName}
                onChange={handleChange}
                placeholder="e.g. ORD-001"
                className={`${inputBase} ${errors.orderName ? inputError : 'border-stone-200'}`}
              />
              {errors.orderName && <p className="text-red-500 text-xs mt-1.5">{errors.orderName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Color</label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Navy Blue, Pastel Pink"
                className={`${inputBase} ${errors.color ? inputError : 'border-stone-200'}`}
              />
              {errors.color && <p className="text-red-500 text-xs mt-1.5">{errors.color}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Color family</label>
              <div className="flex flex-wrap gap-2">
                {COLOR_FAMILIES.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => {
                      setFormData((p) => ({ ...p, colorFamily: f.value }))
                      if (errors.colorFamily) setErrors((p) => ({ ...p, colorFamily: null }))
                    }}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                      formData.colorFamily === f.value
                        ? `bg-gradient-to-r ${f.color} shadow-md ring-2 ring-amber-500/20`
                        : 'bg-stone-50 border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Quantity (meters)</label>
              <div className="relative">
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min={100}
                  max={1000}
                  step={50}
                  className={`${inputBase} pr-12 ${errors.quantity ? inputError : 'border-stone-200'}`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-medium">m</span>
              </div>
              <p className="text-xs text-stone-500 mt-1">100 – 1000 meters</p>
              {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Deadline</label>
              <input
                type="datetime-local"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                min={minDate}
                className={`${inputBase} ${errors.deadline ? inputError : 'border-stone-200'}`}
              />
              {errors.deadline && <p className="text-red-500 text-xs mt-1.5">{errors.deadline}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Order type</label>
              <div className="flex flex-wrap gap-2">
                {ORDER_TYPES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, orderType: t.value }))}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                      formData.orderType === t.value
                        ? t.style + ' shadow-sm'
                        : 'bg-stone-50 border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <span>{t.label}</span>
                    <span className="ml-1.5 text-xs opacity-80">({t.desc})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
