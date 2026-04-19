import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DATA = {
  "Computer Science": { USA: { salary: 120000, cost: 45000 }, Canada: { salary: 85000, cost: 25000 }, UK: { salary: 70000, cost: 30000 }, Germany: { salary: 65000, cost: 5000 }, Australia: { salary: 90000, cost: 28000 } },
  "MBA": { USA: { salary: 110000, cost: 60000 }, Canada: { salary: 80000, cost: 35000 }, UK: { salary: 90000, cost: 40000 }, Germany: { salary: 70000, cost: 8000 }, Australia: { salary: 85000, cost: 38000 } },
  "Data Science": { USA: { salary: 115000, cost: 42000 }, Canada: { salary: 82000, cost: 22000 }, UK: { salary: 72000, cost: 28000 }, Germany: { salary: 68000, cost: 5000 }, Australia: { salary: 88000, cost: 26000 } },
  "Mechanical Engg": { USA: { salary: 90000, cost: 38000 }, Canada: { salary: 72000, cost: 20000 }, UK: { salary: 60000, cost: 25000 }, Germany: { salary: 62000, cost: 3000 }, Australia: { salary: 78000, cost: 24000 } },
}

export default function CareerNavigator() {
  const navigate = useNavigate()
  const [course, setCourse] = useState('Computer Science')
  const [country, setCountry] = useState('USA')

  const info = DATA[course]?.[country]
  const roi = info ? Math.round(((info.salary * 2 - info.cost * 2) / (info.cost * 2)) * 100) : 0

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-gray-700 text-sm">← Back</button>
        <span className="text-lg font-bold">🎯 Career Navigator</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Career & ROI Navigator</h1>
        <p className="text-gray-500 mb-8">Compare salary vs tuition cost across countries.</p>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex gap-4 flex-wrap mb-8">
          <div className="flex-1 min-w-[180px]">
            <label className="text-sm font-medium text-gray-700 mb-1 block">Course</label>
            <select value={course} onChange={e => setCourse(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400">
              {Object.keys(DATA).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label className="text-sm font-medium text-gray-700 mb-1 block">Country</label>
            <select value={country} onChange={e => setCountry(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400">
              {Object.keys(DATA[course]).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {info && (
          <>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Avg Annual Salary', val: `$${info.salary.toLocaleString()}`, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
                { label: 'Annual Tuition', val: `$${info.cost.toLocaleString()}`, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
                { label: '2-Year ROI', val: `${roi}%`, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
              ].map(s => (
                <div key={s.label} className={`${s.bg} border rounded-2xl p-5 text-center`}>
                  <div className="text-xs text-gray-500 mb-1">{s.label}</div>
                  <div className={`text-2xl font-extrabold ${s.color}`}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="font-bold text-gray-700 mb-5 text-sm uppercase tracking-widest">All Countries Comparison</h2>
              {Object.entries(DATA[course]).map(([c, d]) => (
                <div key={c} className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span className="font-medium">{c}</span>
                    <span>Salary: ${d.salary.toLocaleString()} · Cost: ${d.cost.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full transition-all duration-500"
                      style={{ width: `${(d.salary / 130000) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}