import React, { useState } from 'react'
import NumberInput from './components/NumberInput.jsx'
import { postCalculate } from './services/api.js'


export default function App() {
  const [form, setForm] = useState({
    currentAge: 30,
    retirementAge: 65,
    income: 90000,
    expenses: 50000,
    netWorth: 60000,
    debt: 10000,
    returnRate: 0.05,
    inflationRate: 0.02,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value === '' ? '' : Number(value) }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const payload = {
        ...form,
        currentAge: Number(form.currentAge),
        retirementAge: Number(form.retirementAge),
        income: Number(form.income),
        expenses: Number(form.expenses),
        netWorth: Number(form.netWorth),
        debt: Number(form.debt),
        returnRate: Number(form.returnRate),
        inflationRate: Number(form.inflationRate),
      }
      const data = await postCalculate(payload)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: '0 16px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 10 }}>RetireWise – Retirement Planner</h1>
      <p style={{ color: '#666', marginBottom: 20 }}>
        Enter your current numbers and click Calculate. The app calls a FastAPI backend at
        <code> VITE_API_BASE_URL</code>.
      </p>

      <form onSubmit={handleSubmit} style={{ background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <NumberInput label="Current Age" name="currentAge" value={form.currentAge} onChange={handleChange} min="0" />
          <NumberInput label="Desired Retirement Age" name="retirementAge" value={form.retirementAge} onChange={handleChange} min="0" />

          <NumberInput label="Current Annual Income ($)" name="income" value={form.income} onChange={handleChange} min="0" step="0.01" />
          <NumberInput label="Annual Expenses ($)" name="expenses" value={form.expenses} onChange={handleChange} min="0" step="0.01" />

          <NumberInput label="Current Net Worth ($)" name="netWorth" value={form.netWorth} onChange={handleChange} min="0" step="0.01" />
          <NumberInput label="Total Debt ($)" name="debt" value={form.debt} onChange={handleChange} min="0" step="0.01" />

          <NumberInput label="Expected Return Rate (e.g., 0.05)" name="returnRate" value={form.returnRate} onChange={handleChange} step="0.0001" />
          <NumberInput label="Inflation Rate (e.g., 0.02)" name="inflationRate" value={form.inflationRate} onChange={handleChange} step="0.0001" />
        </div>

        <button type="submit" disabled={loading} style={{ marginTop: 16, padding: '10px 14px', borderRadius: 10, background: '#1f6feb', color: '#fff', border: 'none' }}>
          {loading ? 'Calculating…' : 'Calculate'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: 16, color: '#b00020' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 20, background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Results</h2>
          {result.retireAge !== null ? (
            <ul>
              <li><strong>Retirement Age:</strong> {result.retireAge}</li>
              <li><strong>Projected Savings:</strong> ${result.finalSavings}</li>
              <li><strong>Safe Withdrawal (4% rule):</strong> ${result.safeWithdraw}/year</li>
            </ul>
          ) : (
            <p>It looks like the plan may not be sustainable before age 100. Try adjusting savings or expenses.</p>
          )}
        </div>
      )}
    </div>
  )
}


