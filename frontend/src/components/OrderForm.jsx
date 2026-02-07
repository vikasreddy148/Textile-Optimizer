import { useState } from 'react'

const COLOR_FAMILIES = ['WHITE', 'LIGHT', 'MEDIUM', 'DARK', 'BLACK']
const ORDER_TYPES = ['RUSH', 'STANDARD', 'BULK']

export default function OrderForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    orderName: '',
    color: '',
    colorFamily: 'LIGHT',
    quantity: 100,
    deadline: '',
    orderType: 'STANDARD',
  })
  const [errors, setErrors] = useState({})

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
    onSubmit(payload)
    setFormData({
      orderName: '',
      color: '',
      colorFamily: 'LIGHT',
      quantity: 100,
      deadline: '',
      orderType: 'STANDARD',
    })
  }

  const minDate = new Date().toISOString().slice(0, 16)

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
      <h3 className="text-lg font-display font-semibold text-stone-800 mb-4">Create New Order</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Order Name</label>
          <input
            type="text"
            name="orderName"
            value={formData.orderName}
            onChange={handleChange}
            placeholder="e.g. ORD-001"
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
              errors.orderName ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {errors.orderName && <p className="text-red-500 text-xs mt-1">{errors.orderName}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Color</label>
          <input
            type="text"
            name="color"
            value={formData.color}
            onChange={handleChange}
            placeholder="e.g. Navy Blue"
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
              errors.color ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {errors.color && <p className="text-red-500 text-xs mt-1">{errors.color}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Color Family</label>
          <select
            name="colorFamily"
            value={formData.colorFamily}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            {COLOR_FAMILIES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Quantity (meters)</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min={100}
            max={1000}
            step={50}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
              errors.quantity ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Deadline</label>
          <input
            type="datetime-local"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={minDate}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
              errors.deadline ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {errors.deadline && <p className="text-red-500 text-xs mt-1">{errors.deadline}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Order Type</label>
          <select
            name="orderType"
            value={formData.orderType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            {ORDER_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Creating...
            </>
          ) : (
            'Create Order'
          )}
        </button>
      </div>
    </form>
  )
}
