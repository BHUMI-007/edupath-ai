import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { icon: "🤖", title: "AI Mentor Chatbot", desc: "Real-time guidance on courses, universities, and career paths — powered by Claude AI.", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", path: "/chatbot" },
  { icon: "🎯", title: "Career Navigator", desc: "Explore salary trends, ROI on degrees, and job market insights across 50+ countries.", color: "text-indigo-700", bg: "bg-indigo-50", border: "border-indigo-200", path: "/career" },
  { icon: "💰", title: "Loan Estimator", desc: "Calculate education loan eligibility, EMI, and repayment plans for your profile.", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", path: "/loan" },
  { icon: "🏫", title: "Admission Predictor", desc: "Input GPA, GRE scores and work experience — get admit chances at top universities.", color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200", path: "/admission" },
]

const STATS = [
  { val: "50+", label: "Countries" },
  { val: "200+", label: "Universities" },
  { val: "10K+", label: "Students" },
  { val: "95%", label: "Satisfaction" },
]

export default function Home() {
  const { user, login } = useAuth()
  const navigate = useNavigate()

  const handleStart = async () => {
    if (user) {
      navigate('/dashboard')
    } else {
      await login()
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] font-sans">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">
            <span className="text-emerald-500">●</span> EduPath{" "}
            <span className="text-indigo-600">AI</span>
          </span>
          <div className="hidden md:flex gap-8 text-sm text-gray-500 font-medium">
            {["Features", "How It Works", "Modules"].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="hover:text-gray-900 transition-colors">{l}</a>
            ))}
          </div>
          <button onClick={handleStart}
            className="bg-gray-900 text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            Get Started →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-24 px-6 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <span className="inline-block text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full mb-6 tracking-wide">
            ✦ Powered by Claude AI
          </span>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
            Your AI-powered<br />
            <span className="text-emerald-500">education</span> advisor.
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-lg mb-10">
            Navigate universities, careers, loans, and admissions — all in one place.
            Built for students who refuse to guess.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button onClick={handleStart}
              className="bg-gray-900 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-gray-700 transition-colors text-base">
              Start for free →
            </button>
            <a href="#features"
              className="border border-gray-300 text-gray-600 font-medium px-6 py-3.5 rounded-xl hover:border-gray-500 transition-colors text-base">
              See how it works
            </a>
          </div>
        </div>

        {/* Chat preview card */}
        <div className="flex-1 w-full max-w-sm">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-indigo-400" />
              <span className="text-xs text-gray-400 ml-2 font-medium">AI Mentor</span>
            </div>
            <div className="bg-gray-100 text-gray-700 text-sm rounded-2xl rounded-tl-sm px-4 py-3 mb-3 max-w-[85%]">
              Should I do MS in USA or Canada? 🤔
            </div>
            <div className="bg-emerald-500 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3 ml-auto max-w-[90%]">
              Based on your GPA 8.2 and budget, Canada offers faster PR pathways. UofT CS has 78% admit rate for your profile ✨
            </div>
            <div className="flex gap-1 mt-3 ml-1">
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'0ms'}} />
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'150ms'}} />
              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'300ms'}} />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-gray-100 bg-white py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-gray-900 tracking-tight">{s.val}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">What EduPath Does</span>
          <h2 className="text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">Four tools. One smart platform.</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">Everything a student needs — from choosing a course to getting admitted.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(f => (
            <div key={f.title} onClick={() => navigate(f.path)}
              className={`${f.bg} ${f.border} border rounded-2xl p-6 cursor-pointer hover:shadow-md transition-shadow`}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className={`font-bold text-base mb-2 ${f.color}`}>{f.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-gray-900 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Simple Process</span>
          <h2 className="text-4xl font-extrabold text-white mt-3 tracking-tight mb-16">Up and running in 3 steps.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { num: "01", title: "Sign in", desc: "Quick Google login — no forms, no friction." },
              { num: "02", title: "Tell us your goal", desc: "Study abroad? Change careers? Upskill? We listen." },
              { num: "03", title: "Get your roadmap", desc: "Personalized AI-generated plan with actionable next steps." },
            ].map(s => (
              <div key={s.num} className="text-left">
                <div className="text-5xl font-black text-emerald-500 mb-4">{s.num}</div>
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Ready to plan your future?</h2>
        <p className="text-gray-500 mb-8">Join thousands of students making smarter education decisions.</p>
        <button onClick={handleStart}
          className="bg-emerald-500 text-white font-bold px-10 py-4 rounded-xl text-lg hover:bg-emerald-600 transition-colors">
          Get Started — It's Free →
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <span className="font-bold text-gray-700">
            <span className="text-emerald-500">●</span> EduPath <span className="text-indigo-600">AI</span>
          </span>
          <span>Built with ❤️ for students · Powered by Claude API</span>
        </div>
      </footer>

    </div>
  )
}