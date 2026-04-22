import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRegister } from '../api/hooks'
import { useToast } from '../stores/toast'

export default function Register() {
  const navigate = useNavigate()
  const { addToast } = useToast()
  const registerMutation = useRegister()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    registerMutation.mutate(form, {
      onSuccess: () => { addToast('Account created! Please sign in.'); navigate('/login') },
      onError: (err) => addToast(err.response?.data?.detail || 'Registration failed', 'error'),
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Get Started</h1>
        <p>Create an account to discover exclusive travel deals</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" required />
          </div>
          <div className="form-group">
            <label>Phone (Optional)</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+66..." />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
