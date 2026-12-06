
import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import Sidebar from './Sidebar'
import Footer from './Footer'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex min-h-screen flex-col bg-[#f0f7f1] text-slate-800">

      <div className="flex flex-1">

        {/* Left Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} />

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* Sidebar Toggle */}
          <div className="flex items-center gap-3 px-4 pt-5 sm:px-6">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 text-green-800 hover:bg-green-100"
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
            >
              ☰
            </button>
          </div>

          {/* Page Content */}
          <Outlet />

        </div>
      </div>

      <Footer />

    </div>
  )
}
