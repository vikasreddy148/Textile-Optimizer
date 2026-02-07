import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getDashboardAnalytics } from '../api/dashboard'

const COLOR_FAMILY_STYLES = {
  WHITE: 'bg-stone-100 text-stone-800 border-stone-200',
  LIGHT: 'bg-amber-100 text-amber-900 border-amber-200',
  MEDIUM: 'bg-amber-200 text-amber-950 border-amber-300',
  DARK: 'bg-stone-600 text-stone-100 border-stone-600',
  BLACK: 'bg-stone-900 text-stone-100 border-stone-800',
}

const COLOR_FAMILY_BAR = {
  WHITE: 'bg-stone-300',
  LIGHT: 'bg-amber-300',
  MEDIUM: 'bg-amber-500',
  DARK: 'bg-stone-600',
  BLACK: 'bg-stone-800',
}

const ORDER_TYPE_STYLES = {
  RUSH: 'bg-red-500/10 text-red-700 border-red-200',
  STANDARD: 'bg-blue-500/10 text-blue-700 border-blue-200',
  BULK: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
}

const COLOR_FAMILY_ORDER = ['WHITE', 'LIGHT', 'MEDIUM', 'DARK', 'BLACK']
const ORDER_TYPE_ORDER = ['RUSH', 'STANDARD', 'BULK']

export default function Dashboard() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardAnalytics()
      .then((res) => setAnalytics(res.data))
      .catch(() => setAnalytics(null))
      .finally(() => setLoading(false))
  }, [])

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const ordersByColorFamily = analytics?.ordersByColorFamily || {}
  const ordersByOrderType = analytics?.ordersByOrderType || {}

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50/30 to-stone-100">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-200/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'30\' height=\'30\' viewBox=\'0 0 30 30\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1.22676 0C1.91374 0 2.45351 0.539773 2.45351 1.22676C2.45351 1.91374 1.91374 2.45351 1.22676 2.45351C0.539773 2.45351 0 1.91374 0 1.22676C0 0.539773 0.539773 0 1.22676 0Z\' fill=\'rgba(251,191,36,0.15)\'/%3E%3C/svg%3E')] opacity-60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-stone-900 tracking-tight">
            {greeting()}, {user?.name?.split(' ')[0] || 'there'}
          </h1>
          <p className="mt-2 text-stone-600 text-lg">
            Manage your textile production and optimize schedules in one place.
          </p>

          {/* Quick Stats */}
          {!loading && analytics && (
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/80 backdrop-blur border border-stone-200/80 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-stone-800">{analytics.totalOrders ?? 0}</p>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">Orders</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/80 backdrop-blur border border-stone-200/80 shadow-sm">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${analytics.scheduleReady ? 'bg-emerald-100' : 'bg-stone-100'}`}>
                  <svg className={`w-5 h-5 ${analytics.scheduleReady ? 'text-emerald-600' : 'text-stone-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">{analytics.scheduleReady ? 'Optimized' : 'Not yet'}</p>
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">Schedule</p>
                </div>
              </div>
              {analytics.scheduleReady && analytics.cleaningTimeSaved != null && (
                <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/80 backdrop-blur border border-stone-200/80 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-emerald-700">{analytics.cleaningTimeSaved} min</p>
                    <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">Time Saved</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Deadline Alerts */}
        {!loading && analytics && (analytics.overdueOrders?.length > 0 || analytics.approachingDeadlineOrders?.length > 0) && (
          <div className="mb-8 space-y-4">
            <h2 className="text-lg font-display font-semibold text-stone-700">Deadline Alerts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analytics.overdueOrders?.length > 0 && (
                <div className="rounded-2xl border-2 border-red-200 bg-red-50/80 overflow-hidden">
                  <div className="px-6 py-3 border-b border-red-200 bg-red-100/80 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="font-semibold text-red-800">Overdue Orders ({analytics.overdueOrders.length})</h3>
                  </div>
                  <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
                    {analytics.overdueOrders.map((o) => (
                      <Link
                        key={o.id}
                        to="/schedule"
                        className="flex justify-between items-center px-4 py-2 rounded-lg bg-white border border-red-100 hover:border-red-300 transition-colors"
                      >
                        <span className="font-medium text-stone-800">{o.orderName}</span>
                        <span className="text-sm text-red-600 font-medium">
                          {o.deadline ? new Date(o.deadline).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {analytics.approachingDeadlineOrders?.length > 0 && (
                <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/80 overflow-hidden">
                  <div className="px-6 py-3 border-b border-amber-200 bg-amber-100/80 flex items-center gap-2">
                    <svg className="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="font-semibold text-amber-800">Approaching Deadlines — within 24h ({analytics.approachingDeadlineOrders.length})</h3>
                  </div>
                  <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
                    {analytics.approachingDeadlineOrders.map((o) => (
                      <Link
                        key={o.id}
                        to="/schedule"
                        className="flex justify-between items-center px-4 py-2 rounded-lg bg-white border border-amber-100 hover:border-amber-300 transition-colors"
                      >
                        <span className="font-medium text-stone-800">{o.orderName}</span>
                        <span className="text-sm text-amber-700 font-medium">
                          {o.deadline ? new Date(o.deadline).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {!loading && analytics && (
          <div className="mb-12 space-y-8">
            <h2 className="text-lg font-display font-semibold text-stone-700">Analytics</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Orders by Color Family */}
              <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 overflow-hidden">
                <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/80">
                  <h3 className="text-base font-display font-semibold text-stone-800">Orders by Color Family</h3>
                  <p className="text-sm text-stone-500 mt-0.5">Distribution across dyeing progression</p>
                </div>
                <div className="p-6">
                  {analytics.totalOrders === 0 ? (
                    <p className="text-stone-500 text-sm">No orders yet. Create orders to see the distribution.</p>
                  ) : (
                    <div className="space-y-4">
                      {COLOR_FAMILY_ORDER.map((family) => {
                        const count = ordersByColorFamily[family] ?? 0
                        const maxCount = Math.max(...Object.values(ordersByColorFamily), 1)
                        const widthPercent = maxCount > 0 ? (count / maxCount) * 100 : 0
                        return (
                          <div key={family} className="flex items-center gap-4">
                            <span className={`w-20 shrink-0 px-2 py-1 rounded-lg text-xs font-medium border ${COLOR_FAMILY_STYLES[family] || 'bg-stone-100'}`}>
                              {family}
                            </span>
                            <div className="flex-1 h-6 bg-stone-100 rounded-lg overflow-hidden">
                              <div
                                className={`h-full rounded-lg transition-all duration-500 ${COLOR_FAMILY_BAR[family] || 'bg-stone-300'}`}
                                style={{ width: `${widthPercent}%`, minWidth: count > 0 ? '24px' : 0 }}
                              />
                            </div>
                            <span className="w-8 text-right text-sm font-semibold text-stone-700">{count}</span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Orders by Order Type */}
              <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 overflow-hidden">
                <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/80">
                  <h3 className="text-base font-display font-semibold text-stone-800">Orders by Order Type</h3>
                  <p className="text-sm text-stone-500 mt-0.5">RUSH, STANDARD, and BULK breakdown</p>
                </div>
                <div className="p-6">
                  {analytics.totalOrders === 0 ? (
                    <p className="text-stone-500 text-sm">No orders yet. Create orders to see the breakdown.</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-4">
                      {ORDER_TYPE_ORDER.map((type) => {
                        const count = ordersByOrderType[type] ?? 0
                        const total = analytics.totalOrders || 1
                        const pct = Math.round((count / total) * 100)
                        return (
                          <div
                            key={type}
                            className={`rounded-xl p-4 border-2 text-center ${ORDER_TYPE_STYLES[type]}`}
                          >
                            <p className="text-2xl font-display font-bold">{count}</p>
                            <p className="text-sm font-medium mt-0.5">{type}</p>
                            <p className="text-xs opacity-80 mt-1">{pct}%</p>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Schedule Performance Metrics (when optimized) */}
            {analytics.scheduleReady && (
              <div className="rounded-2xl bg-white shadow-sm border border-stone-200/80 overflow-hidden">
                <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/80">
                  <h3 className="text-base font-display font-semibold text-stone-800">Schedule Performance</h3>
                  <p className="text-sm text-stone-500 mt-0.5">Optimization impact and efficiency</p>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                    <div className="text-center p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <p className="text-2xl font-display font-bold text-amber-700">
                        {analytics.averageCleaningTimeSavedPerOrder ?? 0} min
                      </p>
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mt-1">Avg. Time Saved / Order</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <p className="text-2xl font-display font-bold text-stone-800">
                        {analytics.optimizedCleaningTime ?? 0} min
                      </p>
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mt-1">Optimized Cleaning Time</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <p className="text-2xl font-display font-bold text-stone-800">
                        {analytics.efficiencyScore != null ? `${analytics.efficiencyScore}%` : '-'}
                      </p>
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mt-1">Efficiency Score</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <p className="text-2xl font-display font-bold text-stone-800">
                        {analytics.deadlineCompliance != null ? `${analytics.deadlineCompliance}%` : '-'}
                      </p>
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mt-1">Deadline Compliance</p>
                    </div>
                  </div>
                  {analytics.fifoCleaningTime != null && (
                    <p className="text-sm text-stone-500 mt-4 text-center">
                      FIFO would take <span className="font-semibold text-stone-700">{analytics.fifoCleaningTime} min</span> of cleaning
                      → Optimization saves <span className="font-semibold text-emerald-600">{analytics.cleaningTimeSaved} min</span>
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <h2 className="text-lg font-display font-semibold text-stone-700 mb-4">Quick actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/orders"
            className="group relative block overflow-hidden rounded-2xl bg-white p-8 shadow-sm border border-stone-200/80 hover:border-amber-300/60 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100/50 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex items-start gap-6">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-display font-semibold text-stone-900 group-hover:text-amber-800 transition-colors">
                  Create Orders
                </h3>
                <p className="mt-2 text-stone-500 text-sm leading-relaxed">
                  Add new fabric orders with color, quantity, deadline, and order type. Orders support RUSH, STANDARD, and BULK.
                </p>
                <span className="inline-flex items-center mt-4 text-sm font-medium text-amber-600 group-hover:text-amber-700">
                  Go to Orders
                  <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>

          <Link
            to="/schedule"
            className="group relative block overflow-hidden rounded-2xl bg-white p-8 shadow-sm border border-stone-200/80 hover:border-amber-300/60 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100/50 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex items-start gap-6">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-stone-600 to-stone-800 flex items-center justify-center shadow-lg shadow-stone-500/20 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-display font-semibold text-stone-900 group-hover:text-amber-800 transition-colors">
                  View Schedule
                </h3>
                <p className="mt-2 text-stone-500 text-sm leading-relaxed">
                  See the optimized production sequence, cleaning time metrics, and run optimization to minimize machine downtime.
                </p>
                <span className="inline-flex items-center mt-4 text-sm font-medium text-amber-600 group-hover:text-amber-700">
                  Go to Schedule
                  <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* How It Works */}
        <div className="mt-16 rounded-2xl bg-gradient-to-br from-stone-900 to-stone-800 p-8 md:p-10 shadow-xl border border-stone-700/50">
          <h2 className="text-xl font-display font-semibold text-white mb-6">How it works</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { step: '1', title: 'Create orders', desc: 'Add orders with color family and type' },
              { step: '2', title: 'Optimize', desc: 'Click Optimize on the Schedule page' },
              { step: '3', title: 'Color flow', desc: 'WHITE → LIGHT → MEDIUM → DARK → BLACK' },
              { step: '4', title: 'Priority', desc: 'RUSH orders first within each family' },
              { step: '5', title: 'Save time', desc: 'Minimize cleaning between transitions' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 font-display font-bold flex items-center justify-center text-lg">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-stone-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
