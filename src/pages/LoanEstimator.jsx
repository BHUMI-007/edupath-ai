import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoanEstimator() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ annual_income: '', course: '', country: 'USA', duration_years: 2 })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const COUNTRIES = ["USA", "Canada", "UK", "Australia", "Germany", "India"]

  const submit = async () => {
    if (!form.annual_income || !form.course) return
    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/loan-estimate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, annual_income: parseFloat(form.annual_income), duration_years: parseInt(form.duration_years) })
      })
      setResult(await res.json())
    } catch { alert('Something went wrong!') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-gray-700 text-sm">← Back</button>
        <span className="text-lg font-bold">💰 Loan Estimator</span>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Education Loan Estimator</h1>
        <p className="text-gray-500 mb-8">Find out how much loan you're eligible for.</p>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Annual Income (USD/INR)</label>
            <input type="number" placeholder="e.g. 50000"
              value={form.annual_income} onChange={e => setForm({...form, annual_income: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-400" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Course Name</label>
            <input type="text" placeholder="e.g. MS Computer Science"
              value={form.course} onChange={e => setForm({...form, course: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Country</label>
              <select value={form.country} onChange={e => setForm({...form, country: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-400">
                {COUNTRIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Duration (years)</label>
              <select value={form.duration_years} onChange={e => setForm({...form, duration_years: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-400">
                {[1,2,3,4].map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <button onClick={submit} disabled={loading}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm transition-colors mt-2">
            {loading ? 'Calculating...' : 'Calculate Loan →'}
          </button>
        </div>

        {result && (
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h2 className="font-bold text-amber-700 text-lg mb-4">Your Loan Estimate</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Total Course Cost', val: `${result.currency} ${result.total_course_cost.toLocaleString()}` },
                { label: 'Eligible Loan', val: `${result.currency} ${result.eligible_loan.toLocaleString()}` },
                { label: 'EMI / Month', val: `${result.currency} ${result.emi_per_month.toLocaleString()}` },
                { label: 'Interest Rate', val: result.interest_rate },
                { label: 'Repayment Period', val: `${result.repayment_years} years` },
              ].map(r => (
                <div key={r.label} className="bg-white rounded-xl p-4 border border-amber-100">
                  <div className="text-xs text-gray-500 mb-1">{r.label}</div>
                  <div className="font-bold text-gray-900">{r.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}