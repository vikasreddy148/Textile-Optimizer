const colorFamilyBg = {
  WHITE: 'bg-stone-100 text-stone-800',
  LIGHT: 'bg-amber-100 text-amber-900',
  MEDIUM: 'bg-amber-200 text-amber-950',
  DARK: 'bg-stone-700 text-stone-100',
  BLACK: 'bg-stone-900 text-stone-100',
}

export default function ScheduleTable({ schedule }) {
  if (!schedule || schedule.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 border border-stone-200 text-center text-stone-500">
        No optimized schedule. Click &quot;Optimize Schedule&quot; to generate one.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-stone-200 bg-stone-50">
        <h3 className="text-lg font-display font-semibold text-stone-800">Optimized Schedule</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-stone-100 text-stone-700 text-left text-sm">
              <th className="px-6 py-3 font-medium w-20">#</th>
              <th className="px-6 py-3 font-medium">Order</th>
              <th className="px-6 py-3 font-medium">Color</th>
              <th className="px-6 py-3 font-medium">Family</th>
              <th className="px-6 py-3 font-medium">Cleaning (min)</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((order) => (
              <tr
                key={order.id}
                className="border-t border-stone-200 hover:bg-stone-50 transition-colors"
              >
                <td className="px-6 py-3 font-semibold text-stone-700">{order.positionInSchedule}</td>
                <td className="px-6 py-3 font-medium text-stone-800">{order.orderName}</td>
                <td className="px-6 py-3 text-stone-600">{order.color}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${colorFamilyBg[order.colorFamily] || 'bg-stone-200'}`}
                  >
                    {order.colorFamily}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <span className="font-medium text-amber-700">
                    {order.cleaningTimeFromPrevious != null
                      ? `${order.cleaningTimeFromPrevious} min`
                      : '-'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
