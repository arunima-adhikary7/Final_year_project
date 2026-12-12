
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E7EDE5] bg-[#F8FAF6]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">

        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#527B61] text-2xl text-white shadow-md shadow-green-900/10">
            ✿
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#2D4535]">
              Mood<span className="text-[#82A88C]">Mate.</span>
            </h1>
            <p className="text-xs font-medium tracking-wide text-[#89968B]">
              Your personal AI companion
            </p>
          </div>
        </button>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="/"
            className="text-sm font-semibold text-[#527B61] transition hover:text-[#2D4535]"
          >
            Home
          </a>
          <a
            href="/#features"
            className="text-sm font-medium text-[#7D8B80] transition hover:text-[#527B61]"
          >
            Features
          </a>
          <a
            href="/#about"
            className="text-sm font-medium text-[#7D8B80] transition hover:text-[#527B61]"
          >
            About
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          {/* Availability */}
          <div className="hidden items-center gap-2 rounded-full border border-[#DFE9DD] bg-[#EDF4EA] px-3 py-2 sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#6C9A73]" />
            <span className="text-xs font-semibold text-[#527B61]">
              Here for you
            </span>
          </div>

          {/* Login */}
          <button
            onClick={() => navigate("/login")}
            className="rounded-full border border-[#527B61] px-5 py-2.5 text-sm font-semibold text-[#527B61] transition hover:bg-[#EAF1E8]"
          >
            Log in
          </button>

          {/* Get Started */}
          <button
            onClick={() => navigate("/register")}
            className="hidden rounded-full bg-[#527B61] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-[#3F654D] sm:block"
          >
            Get Started →
          </button>
        </div>
      </div>
    </header>
  );
}
