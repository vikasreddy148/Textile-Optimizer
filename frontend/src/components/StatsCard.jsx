export default function StatsCard({
  totalCleaningTime,
  fifoCleaningTime,
  totalOrders,
  efficiencyScore,
  cleaningTimeSaved,
  deadlineCompliance,
  extraCapacity,
}) {
  const formatMinutes = (mins) => {
    if (mins == null || mins === 0) return '0 min'
    const h = Math.floor(mins / 60)
    const m = Math.round(mins % 60)
    return h > 0 ? `${h}h ${m}m` : `${m} min`
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          Optimized Cleaning
        </p>
        <p className="text-2xl font-display font-bold text-stone-800 mt-1">
          {formatMinutes(totalCleaningTime)}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          FIFO Cleaning
        </p>
        <p className="text-2xl font-display font-bold text-stone-600 mt-1">
          {formatMinutes(fifoCleaningTime)}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          Cleaning Saved
        </p>
        <p className="text-2xl font-display font-bold text-green-600 mt-1">
          {formatMinutes(cleaningTimeSaved)}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          Machine Efficiency
        </p>
        <p className="text-2xl font-display font-bold text-amber-600 mt-1">
          {efficiencyScore != null ? `${efficiencyScore}%` : '-'}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          Deadline Compliance
        </p>
        <p className="text-2xl font-display font-bold text-blue-600 mt-1">
          {deadlineCompliance != null ? `${deadlineCompliance}%` : '-'}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <p className="text-sm font-medium text-stone-500 uppercase tracking-wide">
          Extra Capacity
        </p>
        <p className="text-2xl font-display font-bold text-stone-800 mt-1">
          {extraCapacity != null ? `${extraCapacity} orders` : '-'}
        </p>
      </div>
    </div>
  )
}
