
export default function Sidebar({ sidebarOpen }) {
  return (
    <aside
      className={`${
        sidebarOpen ? 'w-64' : 'w-0'
      } sticky top-0 h-screen shrink-0 overflow-hidden bg-[#e4f0e6] transition-all duration-300`}
    >
      <div className="flex h-full flex-col p-4">

        {/* Sidebar Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-green-800">
            💚 MoodMate
          </h2>
        </div>

        {/* New Chat */}
        <button
          type="button"
          className="mb-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-green-800 shadow-sm hover:bg-green-50"
        >
          <span className="text-lg">＋</span>
          New Chat
        </button>

        {/* Search */}
        <button
          type="button"
          className="mb-6 flex items-center gap-3 rounded-xl px-4 py-2 text-sm text-slate-600 hover:bg-white"
        >
          🔍 Search chats
        </button>

        {/* Recent Chats */}
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Recents
        </p>

        <div className="space-y-2">
          <button className="w-full truncate rounded-lg px-3 py-2 text-left text-sm hover:bg-white">
            Feeling stressed today
          </button>

          <button className="w-full truncate rounded-lg px-3 py-2 text-left text-sm hover:bg-white">
            My happy moments
          </button>

          <button className="w-full truncate rounded-lg px-3 py-2 text-left text-sm hover:bg-white">
            Just want to talk
          </button>
        </div>

        {/* Settings */}
        <div className="mt-auto border-t border-green-200 pt-4">
          <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-white">
            ⚙️ Settings
          </button>
        </div>

      </div>
    </aside>
  )
}
