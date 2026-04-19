import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Chatbot from './pages/Chatbot'
import CareerNavigator from './pages/CareerNavigator'
import LoanEstimator from './pages/LoanEstimator'
import AdmissionPredictor from './pages/AdmissionPredictor'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/chatbot" element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
      <Route path="/career" element={<ProtectedRoute><CareerNavigator /></ProtectedRoute>} />
      <Route path="/loan" element={<ProtectedRoute><LoanEstimator /></ProtectedRoute>} />
      <Route path="/admission" element={<ProtectedRoute><AdmissionPredictor /></ProtectedRoute>} />
    </Routes>
  )
}

export default App