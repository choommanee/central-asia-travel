import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLogin } from '../api/hooks'
import { useAuth } from '../stores/auth'
import { useToast } from '../stores/toast'

export default function Login() {
  const navigate = useNavigate()
  const { login: setAuth } = useAuth()
  const { addToast } = useToast()
  const loginMutation = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    loginMutation.mutate({ email, password }, {
      onSuccess: async (data) => {
        await setAuth(data)
        addToast('Welcome back!')
        // redirect based on role
        const payload = JSON.parse(atob(data.access_token.split('.')[1]))
        navigate(payload.role === 'admin' ? '/admin' : '/')
      },
      onError: () => addToast('Invalid email or password', 'error'),
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Sign in to access your bookings and deals</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/register">Sign up</Link>
        </div>
      </div>
    </div>
  )
}
