import React from 'react'

const STATUS_STYLES = {
  todo: 'bg-yellow-100 text-yellow-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  done: 'bg-green-100 text-green-800',
}

export default function TaskCard({ task, onEdit, onDelete, onToggleStatus }){
  const statusClass = STATUS_STYLES[task.status] || 'bg-gray-100 text-gray-800'

  return (
    <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-200 transform hover:-translate-y-1">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className={`px-2 py-1 rounded-full text-sm ${statusClass}`}>{task.status}</div>
            <h3 className="font-semibold text-lg">{task.title}</h3>
          </div>
          {task.description && <p className="text-sm text-gray-500 mt-2">{task.description}</p>}
          <div className="text-xs text-gray-400 mt-2">Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</div>
          <div className="text-xs text-gray-400">Created: {new Date(task.createdAt).toLocaleDateString()}</div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button onClick={() => onToggleStatus(task)} className="text-sm text-indigo-600 hover:text-indigo-800">Toggle</button>
          <button onClick={() => onEdit(task)} className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
          <button onClick={() => onDelete(task._id)} className="text-sm text-red-600 hover:text-red-800">Delete</button>
        </div>
      </div>
    </div>
  )
}
