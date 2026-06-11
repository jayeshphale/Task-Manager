import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import AuthContext from '../context/AuthContext'

export default function Login() {
  const { dispatch } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    // client-side validation
    setEmailError('')
    setPasswordError('')
    setError(null)
    if (!email) { setEmailError('Email is required'); return }
    if (!password) { setPasswordError('Password is required'); return }

    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      const { token, user } = res.data.data
      localStorage.setItem('token', token)
      dispatch({ type: 'LOGIN', payload: { token, user } })
      window.location.href = '/'
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      <div className="w-full max-w-4xl mx-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col items-start px-6">
          <div className="mb-6">
            <div className="text-4xl font-bold text-indigo-700">Task Manager</div>
            <div className="text-sm text-gray-500 mt-2">Manage your tasks efficiently</div>
          </div>
          <div className="bg-white/60 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold">Welcome back</h3>
            <p className="text-sm text-gray-600 mt-2">Sign in to continue to your dashboard and manage your tasks.</p>
          </div>
        </div>

        <div className="w-full md:mx-0 p-6 bg-white rounded-xl shadow-lg">
          <form onSubmit={submit} className="space-y-3">
            <h2 className="text-xl font-semibold">Sign in</h2>
            {error && <div className="text-red-600 mb-1">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input className="w-full mt-1 mb-1 p-2 border rounded transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Email" value={email} onChange={e=>{ setEmail(e.target.value); setEmailError('') }} />
              {emailError && <div className="text-xs text-red-600">{emailError}</div>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" className="w-full mt-1 mb-1 p-2 border rounded transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Password" value={password} onChange={e=>{ setPassword(e.target.value); setPasswordError('') }} />
              {passwordError && <div className="text-xs text-red-600">{passwordError}</div>}
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 transition-colors duration-150 text-white p-2 rounded disabled:opacity-60" disabled={loading}>{loading ? 'Signing In...' : 'Sign in'}</button>

            <div className="mt-4 text-center text-sm">
              <span className="text-gray-600">Don't have an account?</span>
              <Link to="/register" className="ml-2 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-150">Register</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
