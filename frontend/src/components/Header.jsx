
export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-2xl">
          💚
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            MoodMate
          </h1>
          <p className="text-sm text-slate-500">
            Your personal AI companion
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm text-green-700 sm:flex">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        Here for you
      </div>
    </header>
  )
}
