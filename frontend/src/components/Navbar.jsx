import React from 'react'
import { FiGrid } from 'react-icons/fi'

export default function Navbar({ children }){
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          
          <div>
            <div className="font-bold text-lg">Task Manager</div>
          </div>
        </div>

        <div className="flex items-center space-x-4">{children}</div>
      </div>
    </nav>
  )
}
