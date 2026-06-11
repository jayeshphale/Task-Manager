import React, { useState, useEffect } from 'react'

const STATUS = ['todo','in-progress','done']

export default function TaskForm({ initial = {}, onCancel, onSubmit }){
  const [title,setTitle]=useState(initial.title||'')
  const [description,setDescription]=useState(initial.description||'')
  const [status,setStatus]=useState(initial.status||'todo')
  const [dueDate,setDueDate]=useState(initial.dueDate ? new Date(initial.dueDate).toISOString().slice(0,10) : '')
  const [errors,setErrors]=useState({})

  useEffect(()=>{
    setTitle(initial.title||'')
    setDescription(initial.description||'')
    setStatus(initial.status||'todo')
    setDueDate(initial.dueDate ? new Date(initial.dueDate).toISOString().slice(0,10) : '')
    setErrors({})
  },[initial])

  const submit = (e)=>{
    e.preventDefault()
    const err = {}
    if (!title) err.title = 'Title is required'
    if (dueDate && isNaN(new Date(dueDate).getTime())) err.dueDate = 'Invalid date'
    if (Object.keys(err).length) return setErrors(err)
    onSubmit({ title, description, status, dueDate: dueDate || undefined })
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input className="w-full mt-1 p-2 border rounded shadow-sm focus:ring-2 focus:ring-indigo-200" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
        {errors.title && <div className="text-xs text-red-600">{errors.title}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea className="w-full mt-1 p-2 border rounded shadow-sm" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>

      <div className="flex gap-2 items-center">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700">Status</label>
          <select value={status} onChange={e=>setStatus(e.target.value)} className="w-full mt-1 p-2 border rounded">
            {STATUS.map(s=> <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="w-48">
          <label className="block text-sm font-medium text-gray-700">Due date</label>
          <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="w-full mt-1 p-2 border rounded" />
          {errors.dueDate && <div className="text-xs text-red-600">{errors.dueDate}</div>}
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded transition" type="submit">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded">Cancel</button>
      </div>
    </form>
  )
}
