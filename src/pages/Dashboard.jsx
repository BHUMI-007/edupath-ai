import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const MODULES = [
  { icon: "🤖", title: "AI Mentor Chatbot", desc: "Ask anything about courses, universities, career paths.", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", btn: "bg-emerald-500 hover:bg-emerald-600", path: "/chatbot" },
  { icon: "🎯", title: "Career Navigator", desc: "Explore salary trends and ROI on your degree.", color: "text-indigo-700", bg: "bg-indigo-50", border: "border-indigo-200", btn: "bg-indigo-500 hover:bg-indigo-600", path: "/career" },
  { icon: "💰", title: "Loan Estimator", desc: "Calculate loan eligibility, EMI and repayment plan.", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", btn: "bg-amber-500 hover:bg-amber-600", path: "/loan" },
  { icon: "🏫", title: "Admission Predictor", desc: "Get your admit chances at top universities.", color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200", btn: "bg-rose-500 hover:bg-rose-600", path: "/admission" },
]

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8]">

      {/* NAV */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">
            <span className="text-emerald-500">●</span> EduPath <span className="text-indigo-600">AI</span>
          </span>
          <div className="flex items-center gap-4">
            <img src={user?.photoURL} alt="avatar"
              className="w-8 h-8 rounded-full border border-gray-200" />
            <span className="text-sm text-gray-600 hidden md:block">{user?.displayName}</span>
            <button onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-lg transition-colors">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <p className="text-sm text-emerald-600 font-semibold mb-1">Welcome back 👋</p>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {user?.displayName?.split(' ')[0]}, what are you exploring today?
        </h1>
        <p className="text-gray-500 mt-2">Pick a module to get started.</p>
      </div>

      {/* MODULE CARDS */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MODULES.map(m => (
            <div key={m.title}
              className={`${m.bg} ${m.border} border rounded-2xl p-6 flex flex-col justify-between min-h-[200px]`}>
              <div>
                <div className="text-3xl mb-3">{m.icon}</div>
                <h3 className={`font-bold text-base mb-2 ${m.color}`}>{m.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{m.desc}</p>
              </div>
              <button onClick={() => navigate(m.path)}
                className={`mt-5 ${m.btn} text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors w-full`}>
                Open →
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}