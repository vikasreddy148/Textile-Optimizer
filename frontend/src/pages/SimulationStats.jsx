import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { runSimulation } from '../api/simulation'

export default function SimulationStats() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleRunSimulation = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await runSimulation()
      setResults(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to run simulation')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-900">Simulation Stats</h1>
          <p className="text-stone-600 mt-2">
            Run 100 test cases (200–300 orders each) and compare FIFO vs optimized cleaning time.
          </p>
        </div>
        <button
          onClick={handleRunSimulation}
          disabled={loading}
          className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shrink-0"
        >
          {loading ? (
            <>
              <LoadingSpinner size="sm" />
              Running...
            </>
          ) : (
            'Run Simulation'
          )}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {results.length === 0 && !loading && (
        <div className="bg-white rounded-xl shadow-md border border-stone-200 p-12 text-center text-stone-500">
          No simulation data yet. Click &quot;Run Simulation&quot; to generate 100 test cases.
        </div>
      )}

      {results.length > 0 && (
        <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-200 bg-stone-50">
            <h3 className="text-lg font-display font-semibold text-stone-800">Test case results</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-100 text-stone-700 text-left text-sm">
                  <th className="px-6 py-3 font-medium">Test Case ID</th>
                  <th className="px-6 py-3 font-medium">Orders</th>
                  <th className="px-6 py-3 font-medium">FIFO (min)</th>
                  <th className="px-6 py-3 font-medium">Optimized (min)</th>
                  <th className="px-6 py-3 font-medium">Saved (min)</th>
                  <th className="px-6 py-3 font-medium">Improvement</th>
                  <th className="px-6 py-3 font-medium w-28">Action</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <tr
                    key={row.testCaseId}
                    className="border-t border-stone-200 hover:bg-stone-50 transition-colors"
                  >
                    <td className="px-6 py-3 font-semibold text-stone-800">{row.testCaseId}</td>
                    <td className="px-6 py-3 text-stone-700">{row.ordersCount}</td>
                    <td className="px-6 py-3 text-stone-700">{row.fifoCleaningTime}</td>
                    <td className="px-6 py-3 text-stone-700">{row.optimizedCleaningTime}</td>
                    <td className="px-6 py-3 font-medium text-emerald-600">{row.cleaningTimeSaved ?? Math.max(0, (row.fifoCleaningTime || 0) - (row.optimizedCleaningTime || 0)).toFixed(1)}</td>
                    <td className="px-6 py-3">
                      <span className="font-medium text-emerald-600">{row.improvementPercent}%</span>
                    </td>
                    <td className="px-6 py-3">
                      <button
                        onClick={() => navigate(`/simulation/${row.testCaseId}`)}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg bg-stone-200 text-stone-800 hover:bg-stone-300 transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
