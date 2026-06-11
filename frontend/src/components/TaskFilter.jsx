import React from 'react'

export default function TaskFilter({ value, onChange }){
  return (
    <div className="flex items-center gap-2">
      <select value={value} onChange={e=>onChange(e.target.value)} className="p-2 border rounded">
        <option value="">All</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  )
}
