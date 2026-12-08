
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const features = [
    {
      number: "01",
      icon: "◉",
      title: "Understand your mood",
      description:
        "Explore facial expression estimates through AI-powered mood detection.",
      color: "bg-[#E9F1E6]",
      iconColor: "text-[#557B5D]",
    },
    {
      number: "02",
      icon: "♡",
      title: "Talk without hesitation",
      description:
        "Share your thoughts with your personal AI companion in a supportive space.",
      color: "bg-[#F5EEE5]",
      iconColor: "text-[#B18B68]",
    },
    {
      number: "03",
      icon: "✿",
      title: "Grow with self-care",
      description:
        "Build emotional awareness through reflection and small mindful moments.",
      color: "bg-[#EAEFF3]",
      iconColor: "text-[#718DA4]",
    },
  ];

  const moods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😔", label: "Sad" },
    { emoji: "😟", label: "Anxious" },
    { emoji: "😡", label: "Angry" },
  ];

  const steps = [
    {
      number: "01",
      icon: "📸",
      title: "Check in with yourself",
      description:
        "Start with an AI-assisted facial expression estimate to explore how you might be feeling.",
    },
    {
      number: "02",
      icon: "💬",
      title: "Let it all out",
      description:
        "Have a meaningful conversation with MoodMate. Your thoughts deserve a space.",
    },
    {
      number: "03",
      icon: "🌱",
      title: "Take things one day at a time",
      description:
        "Reflect, explore recommendations, and give yourself the care you deserve.",
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#F8FAF6] text-[#293D30]">

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative px-6 lg:px-12 pt-16 md:pt-24 pb-24"
      >
        {/* Background decoration */}
        <div className="absolute top-10 right-0 w-96 h-96 rounded-full bg-[#E8F0E5] blur-3xl opacity-70 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#F1EEE3] blur-3xl opacity-60 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Hero left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8D9] bg-white/80 px-4 py-2 shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-[#79A57E]" />
              <span className="text-xs md:text-sm font-semibold tracking-wide text-[#527B61]">
                A LITTLE SPACE FOR YOUR FEELINGS
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.08]">
              Your emotions
              <br />
              deserve to be
              <br />
              <span className="text-[#80A58A]">understood.</span>
            </h1>

            <p className="mt-8 text-base md:text-lg leading-8 text-[#7A897D] max-w-lg">
              Meet MoodMate — your personal AI companion for emotional
              awareness. Understand your feelings, express your thoughts,
              and make space for yourself, one moment at a time.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-10">
              <button
                onClick={() => navigate("/camera")}
                className="group flex items-center gap-3 rounded-2xl bg-[#527B61] px-7 py-4 text-white font-semibold shadow-xl shadow-[#527B61]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#3E644B]"
              >
                Explore My Mood
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>

              <button
                onClick={() => navigate("/conversation")}
                className="flex items-center gap-3 rounded-2xl border border-[#DCE6D9] bg-white px-7 py-4 font-semibold text-[#527B61] transition-all hover:bg-[#EEF4EA]"
              >
                <span className="text-lg">▷</span>
                Talk to MoodMate
              </button>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["🌷", "🌿", "☀️", "🦋"].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-[3px] border-[#F8FAF6] bg-white flex items-center justify-center text-lg shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-bold text-[#405B47]">
                  A space without judgment.
                </p>
                <p className="text-xs text-[#929E94] mt-1">
                  Your feelings are always worth exploring.
                </p>
              </div>
            </div>
          </div>

          {/* Hero right visual */}
          <div className="relative flex items-center justify-center min-h-[530px]">

            <div className="absolute w-[350px] h-[350px] md:w-[480px] md:h-[480px] rounded-full bg-[#E7F0E4]" />
            <div className="absolute w-[290px] h-[290px] md:w-[400px] md:h-[400px] rounded-full border border-[#C9DCC7]" />

            {/* Main card */}
            <div className="relative z-10 w-full max-w-[390px] rounded-[32px] border border-white/90 bg-white/90 p-7 shadow-[0_30px_90px_rgba(63,95,68,0.14)] backdrop-blur-xl">

              <div className="flex justify-between items-center mb-7">
                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-[#9AA79C]">
                    YOUR EMOTIONAL SPACE
                  </p>
                  <h3 className="text-xl font-bold mt-2">
                    Hello, beautiful soul!
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-[#EDF4E9] flex items-center justify-center text-2xl">
                  🌱
                </div>
              </div>

              <div className="rounded-[25px] bg-[#F3F7F0] p-6 text-center">
                <p className="text-xs font-medium text-[#89988C]">
                  Pause. Breathe. Check in.
                </p>

                <div className="my-5 text-7xl">🌻</div>

                <h4 className="text-xl font-bold">
                  How are you feeling today?
                </h4>

                <p className="text-xs text-[#96A198] mt-2">
                  Every emotion has a place here.
                </p>
              </div>

              <div className="mt-6">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] font-bold tracking-[1.5px] text-[#89978C]">
                    EXPLORE YOUR FEELINGS
                  </p>
                  <span className="text-xs text-[#A0B09F]">♡</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {moods.map((mood) => (
                    <div
                      key={mood.label}
                      className="rounded-2xl border border-[#EDF0E9] bg-white py-3 text-center transition-all hover:-translate-y-1 hover:bg-[#EDF4E9]"
                    >
                      <div className="text-2xl">{mood.emoji}</div>
                      <p className="text-[9px] font-medium text-[#8B998D] mt-1">
                        {mood.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#527B61] p-4 text-white">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  💚
                </div>
                <div>
                  <p className="text-sm font-bold">A gentle reminder</p>
                  <p className="text-[11px] text-white/75 mt-1">
                    You are allowed to grow at your own pace.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute top-10 right-0 md:right-[-12px] z-20 rounded-2xl bg-white p-4 shadow-xl shadow-green-900/10 animate-bounce [animation-duration:4s]">
              <div className="text-2xl">✨</div>
              <p className="text-xs font-bold mt-1">You matter</p>
            </div>

            <div className="absolute bottom-8 left-0 md:left-[-18px] z-20 rounded-2xl bg-white p-4 shadow-xl shadow-green-900/10">
              <p className="text-[10px] text-[#98A398]">TODAY'S REMINDER</p>
              <p className="text-sm font-bold text-[#527B61] mt-1">
                Breathe. You're growing. 🌿
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-[#E8EDE5] bg-white py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-6">
          {[
            ["🌿", "Emotional awareness"],
            ["💬", "Supportive conversations"],
            ["✨", "Personal reflection"],
            ["♡", "Self-care moments"],
          ].map(([icon, label]) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-xl">{icon}</span>
              <span className="text-sm font-semibold text-[#738276]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-6 lg:px-12 py-24 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs font-bold tracking-[3px] text-[#80A58A]">
              THE MOODMATE EXPERIENCE
            </span>

            <h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              A little more understanding.
              <span className="text-[#80A58A]"> A lot more care.</span>
            </h2>

            <p className="mt-5 text-[#849188] leading-8">
              Tools designed to help you connect with your emotions and
              create meaningful moments of self-awareness.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-[28px] border border-[#E9EEE7] bg-[#FBFCFA] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(67,99,73,0.10)]"
              >
                <div className="flex justify-between items-start">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color} text-4xl ${feature.iconColor}`}>
                    {feature.icon}
                  </div>

                  <span className="text-sm font-bold text-[#B9C8B8]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-[#344A39]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#87948A]">
                  {feature.description}
                </p>

                <div className="mt-8 h-[2px] w-10 bg-[#A5BDA4] transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#EEF4EB] px-6 lg:px-12 py-24 md:py-28"
      >
        <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[3px] text-[#729679]">
              SIMPLE STEPS, MEANINGFUL MOMENTS
            </span>

            <h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight">
              Your journey starts with you.
            </h2>

            <p className="mt-5 text-[#7F8E80] leading-7">
              There is no perfect way to feel. Just take the next small step.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative rounded-[28px] bg-white p-8 shadow-sm border border-white"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-[#A2B9A1]">
                    STEP {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF4E9] text-3xl">
                    {step.icon}
                  </div>
                </div>

                <h3 className="mt-8 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#89968B]">
                  {step.description}
                </p>

                {index < 2 && (
                  <span className="hidden lg:block absolute -right-6 top-1/2 z-10 text-2xl text-[#91AD91]">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="about" className="px-6 lg:px-12 py-24 bg-[#F8FAF6]">
        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[36px] bg-[#42684F] px-8 py-16 md:px-20 md:py-20 text-center text-white">

          <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -right-10 w-96 h-96 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="text-5xl mb-7">🌷</div>

            <p className="text-xs font-bold tracking-[3px] text-white/60">
              YOUR STORY MATTERS
            </p>

            <h2 className="mt-5 text-3xl md:text-5xl font-bold leading-tight">
              Give yourself the care you deserve.
            </h2>

            <p className="mt-6 text-sm md:text-base leading-8 text-white/70">
              You don't need to have everything figured out. Begin with a
              simple conversation and make a little time for yourself.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate("/conversation")}
                className="rounded-2xl bg-white px-8 py-4 font-bold text-[#42684F] shadow-lg transition hover:-translate-y-1 hover:bg-[#EDF4E9]"
              >
                Start a Conversation →
              </button>

              <button
                onClick={() => navigate("/camera")}
                className="rounded-2xl border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Mood Detection
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
