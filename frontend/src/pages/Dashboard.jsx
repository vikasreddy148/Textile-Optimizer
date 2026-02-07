import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-display font-bold text-stone-900">Dashboard</h1>
        <p className="text-stone-600 mt-2">
          Optimize your textile production schedule and minimize machine cleaning time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/orders"
          className="block bg-white rounded-xl shadow-md p-8 border border-stone-200 hover:border-amber-400 hover:shadow-lg transition-all group"
        >
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <h2 className="text-xl font-display font-semibold text-stone-800">Create Orders</h2>
          <p className="text-stone-500 mt-1 text-sm">
            Add new fabric orders with color, quantity, and deadline details.
          </p>
        </Link>

        <Link
          to="/schedule"
          className="block bg-white rounded-xl shadow-md p-8 border border-stone-200 hover:border-amber-400 hover:shadow-lg transition-all group"
        >
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
          <h2 className="text-xl font-display font-semibold text-stone-800">View Schedule</h2>
          <p className="text-stone-500 mt-1 text-sm">
            See the optimized production sequence and cleaning time metrics.
          </p>
        </Link>

        <div className="bg-stone-900 rounded-xl p-8 text-stone-100">
          <h2 className="text-xl font-display font-semibold">How It Works</h2>
          <ol className="mt-4 space-y-2 text-sm text-stone-300">
            <li>1. Create orders with color family and type</li>
            <li>2. Click &quot;Optimize Schedule&quot; on the Schedule page</li>
            <li>3. Orders are sequenced WHITE → LIGHT → MEDIUM → DARK → BLACK</li>
            <li>4. RUSH orders get priority within each color family</li>
            <li>5. Minimize cleaning time between color transitions</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
