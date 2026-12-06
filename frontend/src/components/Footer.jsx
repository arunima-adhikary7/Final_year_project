
export default function Footer() {
  return (
    <footer className="bg-[#142B4A] px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">

          {/* Brand */}
          <div>
            <h2 className="mb-2 text-2xl font-bold">
              💚 MoodMate
            </h2>

            <p className="max-w-sm text-sm leading-6 text-blue-100">
              Your personal AI companion. A safe space to
              express yourself, explore your emotions and
              discover things that make you feel better.
            </p>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-3 font-semibold text-blue-200">
              Our Purpose
            </h3>

            <p className="text-sm leading-6 text-blue-100">
              Your feelings matter. MoodMate offers supportive
              conversation and recommendations, not medical
              diagnosis.
            </p>
          </div>

        </div>

        <div className="mt-7 border-t border-blue-400/30 pt-5 text-center">
          <p className="text-xs text-blue-200">
            © 2026 MoodMate. Made with 💚 for you.
          </p>
        </div>

      </div>
    </footer>
  )
}
