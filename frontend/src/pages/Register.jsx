import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState(null)
  const [nameError,setNameError]=useState('')
  const [emailError,setEmailError]=useState('')
  const [passwordError,setPasswordError]=useState('')
  const [success,setSuccess]=useState('')
  const navigate = useNavigate()

  const submit=async(e)=>{
    e.preventDefault()
    setLoading(true)
    // client-side validation
    setNameError('')
    setEmailError('')
    setPasswordError('')
    setError(null)
    setSuccess('')
    if (!name) { setNameError('Name is required'); return }
    if (!email) { setEmailError('Email is required'); return }
    if (!password || password.length < 6) { setPasswordError('Password must be at least 6 characters'); return }

    setLoading(true)
    try{
      await api.post('/auth/register',{name,email,password})
      setSuccess('Account created successfully. Redirecting to login...')
      setTimeout(()=> navigate('/login'), 1500)
    }catch(err){ setError(err?.response?.data?.message || 'Registration failed') }
    finally{ setLoading(false) }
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
            <h3 className="text-lg font-semibold">Get started</h3>
            <p className="text-sm text-gray-600 mt-2">Create an account to start managing your tasks.</p>
          </div>
        </div>

        <div className="w-full md:mx-0 p-6 bg-white rounded-xl shadow-lg">
          <form onSubmit={submit} className="space-y-3">
            <h2 className="text-xl font-semibold">Create account</h2>
            {error && <div className="text-red-600 mb-1">{error}</div>}
            {success && <div className="text-green-600 mb-1">{success}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input className="w-full mt-1 mb-1 p-2 border rounded transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Name" value={name} onChange={e=>{ setName(e.target.value); setNameError('') }} />
              {nameError && <div className="text-xs text-red-600">{nameError}</div>}
            </div>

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

            <button className="w-full bg-green-600 hover:bg-green-700 transition-colors duration-150 text-white p-2 rounded disabled:opacity-60" disabled={loading}>{loading ? 'Creating Account...' : 'Create account'}</button>

            <div className="mt-4 text-center text-sm">
              <span className="text-gray-600">Already have an account?</span>
              <Link to="/login" className="ml-2 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-150">Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
