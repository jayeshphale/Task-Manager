import React, { useContext, useEffect, useState } from 'react'
import AuthContext from '../context/AuthContext'
import TaskContext, { TaskProvider } from '../context/TaskContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import TaskFilter from '../components/TaskFilter'
import Toast from '../components/Toast'

function DashboardInner(){
  const { state: authState, dispatch } = useContext(AuthContext)
  const { state, fetchTasks, createTask, updateTask, deleteTask } = useContext(TaskContext)
  const [filter, setFilter] = useState('')
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(()=>{ fetchTasks(filter) }, [filter])

  const stats = {
    total: state.tasks.length,
    todo: state.tasks.filter(t=>t.status==='todo').length,
    inprogress: state.tasks.filter(t=>t.status==='in-progress').length,
    done: state.tasks.filter(t=>t.status==='done').length,
  }

  const logout = ()=>{ localStorage.removeItem('token'); dispatch({type:'LOGOUT'}); window.location.href='/login' }

  const onCreate = async (payload) => {
    try { await createTask(payload); setToast('Task created'); setShowForm(false) }
    catch(e){ setToast(e?.response?.data?.message || 'Create failed') }
    setTimeout(()=>setToast(''),3000)
  }

  const onUpdate = async (id, payload) => {
    try{ await updateTask(id, payload); setToast('Task updated'); setEditing(null); setShowForm(false) }
    catch(e){ setToast(e?.response?.data?.message || 'Update failed') }
    setTimeout(()=>setToast(''),3000)
  }

  const onDelete = async (id) => {
    if (!confirm('Delete this task?')) return
    try{ await deleteTask(id); setToast('Task deleted') }
    catch(e){ setToast(e?.response?.data?.message || 'Delete failed') }
    setTimeout(()=>setToast(''),3000)
  }

  const toggleStatus = (task) => {
    const next = task.status === 'todo' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'todo'
    onUpdate(task._id, { status: next })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar>
        <div className="flex items-center gap-3">
          <div className="text-sm">{authState?.user?.name || ''}</div>
          <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
        </div>
      </Navbar>

      <div className="max-w-6xl mx-auto p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-semibold">Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome back, {authState?.user?.name || ''}</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <TaskFilter value={filter} onChange={setFilter} />
            <button onClick={()=>{ setShowForm(true); setEditing(null) }} className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 transition">New Task</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-sm text-gray-500">Total Tasks</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-sm text-gray-500">Todo</div>
            <div className="text-2xl font-bold">{stats.todo}</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-sm text-gray-500">In Progress</div>
            <div className="text-2xl font-bold">{stats.inprogress}</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="text-sm text-gray-500">Completed</div>
            <div className="text-2xl font-bold">{stats.done}</div>
          </div>
        </div>

        {showForm && (
          <div className="mb-4 p-4 bg-white rounded-xl shadow-sm">
            <TaskForm initial={editing||{}} onCancel={()=>{setShowForm(false); setEditing(null)}} onSubmit={(vals)=> editing ? onUpdate(editing._id, vals) : onCreate(vals)} />
          </div>
        )}

        {state.loading ? <div className="p-4">Loading...</div> : (
          state.tasks.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <div className="text-2xl">📋 No Tasks Found</div>
              <p className="mt-2">Create your first task to get started.</p>
              <button onClick={()=>setShowForm(true)} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">Create Task</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.tasks.map(t => (
                <TaskCard key={t._id} task={t} onEdit={(task)=>{setEditing(task); setShowForm(true)}} onDelete={onDelete} onToggleStatus={toggleStatus} />
              ))}
            </div>
          )
        )}
      </div>
      <Footer />

      <Toast message={toast} />
    </div>
  )
}

export default function Dashboard(){
  return (
    <TaskProvider>
      <DashboardInner />
    </TaskProvider>
  )
}
