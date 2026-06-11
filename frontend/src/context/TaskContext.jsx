import React, { createContext, useReducer } from 'react'

import { fetchTasks as svcFetch, createTask as svcCreate, updateTask as svcUpdate, deleteTask as svcDelete } from '../services/taskService'

const TaskContext = createContext()

const initialState = { tasks: [], loading: false }

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const fetchTasks = async (status) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const res = await svcFetch(status)
      dispatch({ type: 'SET_TASKS', payload: res.data.data })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const createTask = async (payload) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await svcCreate(payload)
      await fetchTasks()
    } finally { dispatch({ type: 'SET_LOADING', payload: false }) }
  }

  const updateTask = async (id, payload) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await svcUpdate(id, payload)
      await fetchTasks()
    } finally { dispatch({ type: 'SET_LOADING', payload: false }) }
  }

  const deleteTask = async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await svcDelete(id)
      await fetchTasks()
    } finally { dispatch({ type: 'SET_LOADING', payload: false }) }
  }

  return (
    <TaskContext.Provider value={{ state, dispatch, fetchTasks, createTask, updateTask, deleteTask }}>{children}</TaskContext.Provider>
  )
}

export default TaskContext
