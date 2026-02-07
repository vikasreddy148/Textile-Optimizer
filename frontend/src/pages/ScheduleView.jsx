import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScheduleTable from '../components/ScheduleTable'
import StatsCard from '../components/StatsCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { optimizeSchedule, getOptimizedSchedule } from '../api/schedule'
import { exportToCSV, exportToPDF } from '../utils/scheduleExport'

export default function ScheduleView() {
  const [schedule, setSchedule] = useState([])
  const [stats, setStats] = useState({
    totalCleaningTime: 0,
    fifoCleaningTime: 0,
    totalOrders: 0,
    cleaningTimeSaved: 0,
    efficiencyScore: null,
    deadlineCompliance: null,
    extraCapacity: 0,
  })
  const [loading, setLoading] = useState(false)
  const [optimizing, setOptimizing] = useState(false)
  const [error, setError] = useState(null)

  const fetchSchedule = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await getOptimizedSchedule()
      setSchedule(data.schedule || [])
      setStats({
        totalCleaningTime: data.totalCleaningTime ?? 0,
        fifoCleaningTime: data.fifoCleaningTime ?? 0,
        totalOrders: data.totalOrders ?? 0,
        cleaningTimeSaved: data.cleaningTimeSaved ?? 0,
        efficiencyScore: data.efficiencyScore,
        deadlineCompliance: data.deadlineCompliance,
        extraCapacity: data.extraCapacity ?? 0,
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch schedule')
      setSchedule([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSchedule()
  }, [])

  const handleOptimize = async () => {
    setOptimizing(true)
    setError(null)
    try {
      const { data } = await optimizeSchedule()
      setSchedule(data.schedule || [])
      setStats({
        totalCleaningTime: data.totalCleaningTime ?? 0,
        fifoCleaningTime: data.fifoCleaningTime ?? 0,
        totalOrders: data.totalOrders ?? 0,
        cleaningTimeSaved: data.cleaningTimeSaved ?? 0,
        efficiencyScore: data.efficiencyScore,
        deadlineCompliance: data.deadlineCompliance,
        extraCapacity: data.extraCapacity ?? 0,
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to optimize schedule')
    } finally {
      setOptimizing(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-stone-900">Production Schedule</h1>
          <p className="text-stone-600 mt-2">
            Optimize the order sequence to minimize machine cleaning time.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/orders"
            className="px-4 py-2 border border-stone-300 rounded-lg font-medium text-stone-700 hover:bg-stone-100 transition-colors"
          >
            Add Orders
          </Link>
          <div className="flex gap-2 border-l border-stone-200 pl-3">
            <button
              onClick={() => exportToCSV(schedule, stats)}
              disabled={!schedule?.length}
              className="inline-flex items-center gap-2 px-4 py-2 border border-stone-300 rounded-lg font-medium text-stone-700 hover:bg-stone-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Export as CSV"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export CSV
            </button>
            <button
              onClick={() => exportToPDF(schedule, stats)}
              disabled={!schedule?.length}
              className="inline-flex items-center gap-2 px-4 py-2 border border-stone-300 rounded-lg font-medium text-stone-700 hover:bg-stone-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Export as PDF"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Export PDF
            </button>
          </div>
          <button
            onClick={handleOptimize}
            disabled={optimizing}
            className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {optimizing ? (
              <>
                <LoadingSpinner size="sm" />
                Optimizing...
              </>
            ) : (
              'Optimize Schedule'
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-8">
        <StatsCard
          totalCleaningTime={stats.totalCleaningTime}
          fifoCleaningTime={stats.fifoCleaningTime}
          totalOrders={stats.totalOrders}
          efficiencyScore={stats.efficiencyScore}
          cleaningTimeSaved={stats.cleaningTimeSaved}
          deadlineCompliance={stats.deadlineCompliance}
          extraCapacity={stats.extraCapacity}
        />

        {loading ? (
          <div className="bg-white rounded-xl shadow-md p-12 flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <ScheduleTable schedule={schedule} />
        )}
      </div>
    </div>
  )
}
