import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import OrderCreation from './pages/OrderCreation'
import ScheduleView from './pages/ScheduleView'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<OrderCreation />} />
            <Route path="/schedule" element={<ScheduleView />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
