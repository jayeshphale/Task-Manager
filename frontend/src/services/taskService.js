import api from '../api/axios'

export const fetchTasks = (status) => api.get('/tasks', { params: status ? { status } : {} })
export const createTask = (payload) => api.post('/tasks', payload)
export const updateTask = (id, payload) => api.patch(`/tasks/${id}`, payload)
export const deleteTask = (id) => api.delete(`/tasks/${id}`)
