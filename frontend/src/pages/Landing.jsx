import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, loading, navigate])

  if (loading || user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-900">
        <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 lg:pt-32 lg:pb-48">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight">
              Optimize Your
              <span className="block text-amber-400">Textile Production</span>
            </h1>
            <p className="mt-6 text-xl text-stone-300 max-w-2xl mx-auto">
              Minimize dyeing machine cleaning time, meet deadlines, and increase capacity. 
              Smart scheduling for textile factories.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl bg-amber-500 text-stone-900 hover:bg-amber-400 transition-colors"
              >
                Get Started
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-stone-500 text-stone-200 hover:border-stone-400 hover:text-white transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-24 bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-16">
            Why Textile Optimizer?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-stone-800/50 border border-stone-700/50 hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">Save Cleaning Time</h3>
              <p className="text-stone-400">
                Sequence orders by color family to reduce machine cleaning from hours to minutes. 
                Real FIFO comparison shows time saved.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-stone-800/50 border border-stone-700/50 hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">Meet Deadlines</h3>
              <p className="text-stone-400">
                RUSH orders prioritized within color families. Deadline compliance tracking ensures 
                you never miss a customer commitment.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-stone-800/50 border border-stone-700/50 hover:border-amber-500/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">Extra Capacity</h3>
              <p className="text-stone-400">
                Optimized schedules free up 2–3 extra orders per day. Machine efficiency metrics 
                show production vs. cleaning time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Ready to optimize your production?
          </h2>
          <p className="text-xl text-stone-400 mb-8">
            Sign up free and start scheduling smarter today.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold rounded-xl bg-amber-500 text-stone-900 hover:bg-amber-400 transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-stone-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-stone-500 text-sm">
          © {new Date().getFullYear()} Textile Production Schedule Optimizer
        </div>
      </footer>
    </div>
  )
}
