
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.agree) {
      setError("Please accept the terms to continue.");
      return;
    }

    console.log("Registration details:", form);
    // Connect your registration API here.
  };

  return (
    <div className="relative min-h-[85vh] overflow-hidden bg-[#FAFCF8] px-5 py-12 flex items-center justify-center">

      <style>{`
        @keyframes shooting {
          0% {
            transform: translate(0, 0) rotate(-35deg);
            opacity: 0;
          }
          10% { opacity: 1; }
          65% { opacity: 1; }
          100% {
            transform: translate(240px, 150px) rotate(-35deg);
            opacity: 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(0.7);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        @keyframes glow {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.75; }
        }

        .shooting-star {
          position: absolute;
          width: 110px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, #FFFFFF, #A4C9A7);
          filter: drop-shadow(0 0 5px #A5CBA7);
          animation: shooting 4.5s ease-in-out infinite;
          opacity: 0;
        }

        .star-one { top: 18%; left: 4%; animation-delay: 0s; }
        .star-two { top: 39%; left: 20%; animation-delay: 2s; }
        .star-three { top: 65%; left: 0%; animation-delay: 3.2s; }

        .floating-leaf {
          animation: float 5s ease-in-out infinite;
        }

        .sparkle {
          animation: sparkle 2.5s ease-in-out infinite;
        }

        .soft-glow {
          animation: glow 5s ease-in-out infinite;
        }
      `}</style>

      {/* Background */}
      <div className="absolute -top-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#E8F1E5] blur-3xl opacity-70" />
      <div className="absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-[#EDF4E9] blur-3xl opacity-80" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16">

        {/* LEFT ANIMATED SECTION */}
        <div className="relative hidden min-h-[650px] overflow-hidden rounded-[40px] bg-gradient-to-br from-[#EAF3E7] via-[#F3F7EF] to-[#DFEDE0] p-10 lg:flex lg:flex-col lg:items-center lg:justify-center">

          {/* Shooting stars */}
          <div className="shooting-star star-one" />
          <div className="shooting-star star-two" />
          <div className="shooting-star star-three" />

          {/* Glowing background */}
          <div className="soft-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8DFC6]/50 blur-3xl" />

          {/* Sparkles */}
          <div className="sparkle absolute left-12 top-16 text-2xl text-[#86AA88]">✧</div>
          <div className="sparkle absolute right-16 top-28 text-xl text-[#9CB99A]" style={{ animationDelay: "1s" }}>✦</div>
          <div className="sparkle absolute bottom-28 left-16 text-2xl text-[#8CAC8C]" style={{ animationDelay: "1.5s" }}>✧</div>
          <div className="sparkle absolute bottom-20 right-20 text-xl text-[#A0BE9E]" style={{ animationDelay: "0.5s" }}>✦</div>

          {/* Floating leaves */}
          <div className="floating-leaf absolute left-20 top-36 text-5xl opacity-60">🍃</div>
          <div className="floating-leaf absolute right-20 top-48 text-4xl opacity-50" style={{ animationDelay: "1s" }}>🌿</div>
          <div className="floating-leaf absolute bottom-28 right-16 text-5xl opacity-50" style={{ animationDelay: "2s" }}>🍃</div>

          {/* Main illustration */}
          <div className="relative z-10 flex h-64 w-64 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#A9C9A7]/50" />
            <div className="absolute inset-5 rounded-full border border-dashed border-[#A9C9A7]/60" />
            <div className="absolute inset-10 rounded-full bg-white/60 shadow-[0_15px_50px_rgba(90,130,90,0.12)] backdrop-blur-sm" />

            <div className="floating-leaf relative z-10 text-[100px] drop-shadow-sm">
              🌱
            </div>

            <div className="sparkle absolute -right-1 top-10 text-3xl text-[#7FA982]">✧</div>
            <div className="sparkle absolute -left-1 bottom-12 text-2xl text-[#7FA982]">✦</div>
          </div>

          {/* Welcome message */}
          <div className="relative z-10 mt-10 max-w-md text-center">
            <p className="text-xs font-bold uppercase tracking-[4px] text-[#759579]">
              YOUR JOURNEY BEGINS HERE
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight text-[#36563C]">
              Grow at your
              <br />
              own pace.
              <br />
              <span className="font-serif italic text-[#83A786]">
                Bloom in your way.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#829583]">
              There's no perfect way to feel. Create your space,
              explore your emotions and celebrate every little step.
            </p>
          </div>

          {/* Bottom message */}
          <div className="relative z-10 mt-8 flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-5 py-3 shadow-sm backdrop-blur-md">
            <span className="text-lg">🌼</span>
            <span className="text-xs font-medium tracking-wide text-[#718C74]">
              Every new beginning is beautiful.
            </span>
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="mx-auto w-full max-w-md rounded-[32px] border border-[#EDF1E9] bg-white/90 p-7 shadow-[0_20px_70px_rgba(72,105,75,0.08)] backdrop-blur-xl sm:p-10">

          {/* Mobile logo */}
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3E8] text-3xl text-[#527B61]">
              ✿
            </div>
            <span className="text-2xl font-semibold text-[#36563C]">
              MoodMate
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EDF5EA] px-4 py-2 text-xs font-bold text-[#719475]">
              <span className="h-2 w-2 rounded-full bg-[#83AD86]" />
              A NEW BEGINNING
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#304B36]">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#91A092]">
              A little space for your thoughts, feelings and growth.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#536B57]">
                Full name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-2xl border border-[#E6ECE3] bg-[#FAFCF9] px-5 py-3.5 text-sm text-[#304B36] outline-none transition placeholder:text-[#AFBAAF] focus:border-[#9DBD9F] focus:bg-white focus:ring-4 focus:ring-[#B8D4B6]/20"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#536B57]">
                Email address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-2xl border border-[#E6ECE3] bg-[#FAFCF9] px-5 py-3.5 text-sm text-[#304B36] outline-none transition placeholder:text-[#AFBAAF] focus:border-[#9DBD9F] focus:bg-white focus:ring-4 focus:ring-[#B8D4B6]/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#536B57]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full rounded-2xl border border-[#E6ECE3] bg-[#FAFCF9] px-5 py-3.5 pr-16 text-sm text-[#304B36] outline-none transition placeholder:text-[#AFBAAF] focus:border-[#9DBD9F] focus:bg-white focus:ring-4 focus:ring-[#B8D4B6]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7B9E7E] hover:text-[#42684B]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#A0ADA1]">
                Use at least 8 characters.
              </p>
            </div>

            {/* Confirm password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#536B57]">
                Confirm password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                  className="w-full rounded-2xl border border-[#E6ECE3] bg-[#FAFCF9] px-5 py-3.5 pr-16 text-sm text-[#304B36] outline-none transition placeholder:text-[#AFBAAF] focus:border-[#9DBD9F] focus:bg-white focus:ring-4 focus:ring-[#B8D4B6]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7B9E7E] hover:text-[#42684B]"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#829184]">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
                className="mt-1 h-4 w-4 shrink-0 accent-[#719675]"
              />

              <span>
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="font-semibold text-[#648B69] hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-semibold text-[#648B69] hover:underline"
                >
                  Privacy Policy
                </Link>.
              </span>
            </label>

            {/* Error */}
            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="group w-full rounded-2xl bg-[#668D6B] py-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(91,137,97,0.18)] transition duration-300 hover:-translate-y-1 hover:bg-[#527B5B] hover:shadow-[0_12px_25px_rgba(91,137,97,0.25)]"
            >
              Create My Account
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#EDF0EA]" />
            <span className="text-[11px] tracking-[3px] text-[#ADB8AD]">
              OR
            </span>
            <div className="h-px flex-1 bg-[#EDF0EA]" />
          </div>

          <p className="text-center text-sm text-[#89968B]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#648B69] hover:underline"
            >
              Log in
            </Link>
          </p>

          <p className="mt-8 text-center font-serif text-sm italic text-[#9AAC9B]">
            "Little by little, you grow." ♡
          </p>
        </div>
      </div>
    </div>
  );
}
