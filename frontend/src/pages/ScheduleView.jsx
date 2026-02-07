import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScheduleTable from '../components/ScheduleTable'
import StatsCard from '../components/StatsCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { optimizeSchedule, getOptimizedSchedule } from '../api/schedule'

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
        <div className="flex gap-3">
          <Link
            to="/orders"
            className="px-4 py-2 border border-stone-300 rounded-lg font-medium text-stone-700 hover:bg-stone-100 transition-colors"
          >
            Add Orders
          </Link>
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
