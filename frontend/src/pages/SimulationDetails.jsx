import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { getSimulationById } from '../api/simulation'

const colorFamilyBg = {
  WHITE: 'bg-stone-100 text-stone-800',
  LIGHT: 'bg-amber-100 text-amber-900',
  MEDIUM: 'bg-amber-200 text-amber-950',
  DARK: 'bg-stone-700 text-stone-100',
  BLACK: 'bg-stone-900 text-stone-100',
}

const formatTimestamp = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString(undefined, {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

export default function SimulationDetails() {
  const { testCaseId } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const { data: res } = await getSimulationById(testCaseId)
        if (!cancelled) setData(res)
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Failed to load test case')
          setData(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    if (testCaseId) fetchData()
    return () => { cancelled = true }
  }, [testCaseId])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error || 'Test case not found.'}
        </div>
        <Link to="/simulation" className="mt-4 inline-block text-amber-600 hover:underline font-medium">
          ← Back to Simulation Stats
        </Link>
      </div>
    )
  }

  const orders = data.orders || []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/simulation"
          className="text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1"
        >
          ← Back to Simulation Stats
        </Link>
      </div>

      <div className="mb-8 p-6 bg-stone-50 rounded-xl border border-stone-200">
        <h1 className="text-2xl font-display font-bold text-stone-900">Test Case {data.testCaseId}</h1>
        <div className="mt-3 flex flex-wrap gap-6 text-stone-700">
          <span><strong>Orders:</strong> {data.ordersCount}</span>
          <span><strong>FIFO cleaning:</strong> {data.fifoCleaningTime} min</span>
          <span><strong>Optimized cleaning:</strong> {data.optimizedCleaningTime} min</span>
          <span><strong>Time saved:</strong> <span className="text-emerald-600 font-medium">{data.cleaningTimeSaved != null ? data.cleaningTimeSaved : Math.max(0, (data.fifoCleaningTime || 0) - (data.optimizedCleaningTime || 0)).toFixed(1)} min</span></span>
          <span><strong>Improvement:</strong> <span className="text-emerald-600 font-medium">{data.improvementPercent}%</span></span>
        </div>
        <p className="mt-2 text-sm text-stone-500">
          Optimized sequence: RUSH → STANDARD → BULK, then color family (WHITE → LIGHT → MEDIUM → DARK → BLACK), then deadline.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 bg-stone-50">
          <h3 className="text-lg font-display font-semibold text-stone-800">Optimized Production Schedule</h3>
          <p className="text-sm text-stone-500 mt-0.5">Orders in production sequence (RUSH first, then by color family)</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-stone-100 text-stone-700 text-left text-sm">
                <th className="px-6 py-3 font-medium w-16">#</th>
                <th className="px-6 py-3 font-medium">Order</th>
                <th className="px-6 py-3 font-medium">Color Family</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Qty (m)</th>
                <th className="px-6 py-3 font-medium">Production (min)</th>
                <th className="px-6 py-3 font-medium">Cleaning (min)</th>
                <th className="px-6 py-3 font-medium">Deadline</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr
                  key={idx}
                  className="border-t border-stone-200 hover:bg-stone-50 transition-colors"
                >
                  <td className="px-6 py-3 font-semibold text-stone-700">{order.positionInSchedule ?? idx + 1}</td>
                  <td className="px-6 py-3 font-medium text-stone-800">{order.orderName}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${colorFamilyBg[order.colorFamily] || 'bg-stone-200'}`}
                    >
                      {order.colorFamily}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`text-sm font-medium ${order.orderType === 'RUSH' ? 'text-red-600' : order.orderType === 'STANDARD' ? 'text-blue-600' : 'text-emerald-600'}`}>
                      {order.orderType}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-stone-600">{order.quantity ?? '—'}</td>
                  <td className="px-6 py-3 text-stone-600">{order.productionTime ?? '—'} min</td>
                  <td className="px-6 py-3 font-medium text-amber-700">{order.optimizedCleaningTime} min</td>
                  <td className="px-6 py-3 text-stone-600 text-sm">{formatTimestamp(order.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
