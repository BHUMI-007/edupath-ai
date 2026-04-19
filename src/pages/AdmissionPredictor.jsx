import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdmissionPredictor() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ gpa: '', gre: '', work_exp: '', publications: 0, target_country: 'USA' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const COUNTRIES = ["USA", "Canada", "UK"]

  const submit = async () => {
    if (!form.gpa || !form.gre || !form.work_exp) return
    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/admission-predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          gpa: parseFloat(form.gpa),
          gre: parseInt(form.gre),
          work_exp: parseInt(form.work_exp),
          publications: parseInt(form.publications)
        })
      })
      setResult(await res.json())
    } catch { alert('Something went wrong!') }
    setLoading(false)
  }

  const getColor = (prob) => {
    if (prob >= 70) return 'text-emerald-600 bg-emerald-50 border-emerald-200'
    if (prob >= 40) return 'text-amber-600 bg-amber-50 border-amber-200'
    return 'text-rose-600 bg-rose-50 border-rose-200'
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-gray-700 text-sm">← Back</button>
        <span className="text-lg font-bold">🏫 Admission Predictor</span>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Admission Probability</h1>
        <p className="text-gray-500 mb-8">Enter your profile to see admit chances at top universities.</p>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">GPA (out of 10)</label>
              <input type="number" step="0.1" max="10" placeholder="e.g. 8.5"
                value={form.gpa} onChange={e => setForm({...form, gpa: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-rose-400" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">GRE Score (out of 340)</label>
              <input type="number" max="340" placeholder="e.g. 315"
                value={form.gre} onChange={e => setForm({...form, gre: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-rose-400" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Work Experience (years)</label>
              <input type="number" placeholder="e.g. 2"
                value={form.work_exp} onChange={e => setForm({...form, work_exp: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-rose-400" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Publications</label>
              <input type="number" placeholder="e.g. 0"
                value={form.publications} onChange={e => setForm({...form, publications: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-rose-400" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Target Country</label>
            <select value={form.target_country} onChange={e => setForm({...form, target_country: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-rose-400">
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button onClick={submit} disabled={loading}
            className="bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm transition-colors mt-2">
            {loading ? 'Predicting...' : 'Predict Admission →'}
          </button>
        </div>

        {result && (
          <div className="mt-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Profile Strength</div>
                <div className="text-2xl font-extrabold text-gray-900 mt-1">{result.profile_strength}</div>
              </div>
              <div className="text-5xl font-black text-rose-500">{result.overall_score}%</div>
            </div>
            <h2 className="font-bold text-gray-700 text-sm uppercase tracking-widest mb-3">University Matches</h2>
            <div className="flex flex-col gap-3">
              {result.matches.map(u => (
                <div key={u.university} className={`border rounded-xl px-5 py-4 flex justify-between items-center ${getColor(u.probability)}`}>
                  <span className="font-semibold text-sm">{u.university}</span>
                  <span className="font-bold text-lg">{u.probability}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}