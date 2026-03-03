import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login({ onSwitchToRegister }) {
  const [email, setEmail] = useState('admin@hrms.com')
  const [password, setPassword] = useState('admin123')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, setAuth } = useAuth()

  const handlePreview = () => {
    setAuth('preview-token', { id: 1, name: 'Demo User', email: 'demo@hrms.com', role: 'admin' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page login-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">CORPIO</div>
          <div className="auth-tagline">HUMAN RESOURCES PLATFORM</div>
        </div>

        <div className="auth-panel">
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">Login to access your HRMS dashboard</p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Email</label>
              <div className="auth-input">
                <span className="auth-icon">✉️</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label>Password</label>
              <div className="auth-input">
                <span className="auth-icon">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            {error && <div className="auth-error">{error}</div>}
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            <button
              type="button"
              className="auth-btn auth-btn-preview"
              onClick={handlePreview}
            >
              Try Preview (no backend)
            </button>
          </form>

          {onSwitchToRegister && (
            <p className="auth-switch">
              Don&apos;t have an account?{' '}
              <button type="button" className="link-btn" onClick={onSwitchToRegister}>
                Register
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
