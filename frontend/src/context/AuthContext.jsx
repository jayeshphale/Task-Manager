import React, { createContext, useReducer, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext()


const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  loading: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload.user, token: action.payload.token }
    case 'LOGOUT':
      return { ...state, user: null, token: null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.get('/auth/me')
        .then(res => {
          const user = res.data.data
          dispatch({ type: 'LOGIN', payload: { user, token } })
        })
        .catch(() => { localStorage.removeItem('token'); dispatch({ type: 'LOGOUT' }) })
    }
  }, [])

  return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>
}

export default AuthContext
