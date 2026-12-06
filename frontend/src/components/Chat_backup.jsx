
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'moodmate-chat-history'

const welcomeMessage = {
  id: 'welcome',
  sender: 'ai',
  text: "Hey there! 💚 I'm MoodMate, your personal companion. How are you feeling today?",
  timestamp: new Date().toISOString(),
}

const quickReplies = [
  "😊 Happy",
  "😔 Sad",
  "😰 Stressed",
  "😡 Angry",
  "😌 Calm",
  "🤗 Just want to talk",
]
const followUpReplies = {
  happy: [
    "Tell me what made my day special 😊",
    "Suggest something fun 🎉",
    "Recommend some music 🎵",
  ],
  sad: [
    "I want to talk about it 💚",
    "Suggest comforting music 🎵",
    "Suggest a relaxing activity 🌿",
  ],
  stressed: [
    "Try a breathing exercise 🌬️",
    "Help me take a short break 🌿",
    "I want to talk about my stress 💚",
  ],
  angry: [
    "I want to explain what happened 💬",
    "Help me calm down 🌿",
    "Suggest a distraction 🎵",
  ],
  calm: [
    "Recommend relaxing music 🎵",
    "Suggest something creative 🎨",
    "Help me enjoy this moment 🌱",
  ],
  talk: [
    "Let's talk about my day 💬",
    "Let's talk about my interests ✨",
    "Ask me a fun question 😊",
  ],
}
function getMoodKey(mood) {
  if (mood.includes('Happy')) return 'happy'
  if (mood.includes('Sad')) return 'sad'
  if (mood.includes('Stressed')) return 'stressed'
  if (mood.includes('Angry')) return 'angry'
  if (mood.includes('Calm')) return 'calm'
  return 'talk'
}
function getReply(message) {
  const text = message.toLowerCase()

  if (
    text.includes('sad') ||
    text.includes('low') ||
    text.includes('upset') ||
    text.includes('down')
  ) {
    return "I'm sorry you're feeling this way. 💚 I'm here to listen without judging. Would you like to talk about what's on your mind, or find something comforting to do?"
  }

  if (
    text.includes('stress') ||
    text.includes('anxious') ||
    text.includes('overwhelm')
  ) {
    return "Let's take a gentle breath together. 🌿 Would you like to talk about what's stressing you, try a breathing exercise, or take a little break?"
  }

  if (
    text.includes('angry') ||
    text.includes('frustrated') ||
    text.includes('annoyed')
  ) {
    return "It sounds like something has bothered you. 💚 Want to tell me what happened? We can talk it through at your own pace."
  }

  if (text.includes('happy') || text.includes('excited')) {
    return "I'm glad you're feeling happy! 😊 What's making your day special? We can celebrate it together or find something fun to do!"
  }

  if (text.includes('calm') || text.includes('peaceful') || text.includes('relaxed')) {
    return "That sounds peaceful. 🌱 Would you like to enjoy this calm moment, listen to some relaxing music, or explore something you love?"
  }

  if (
    text.includes('talk') ||
    text.includes('hello') ||
    text.includes('hi')
  ) {
    return "Hey! 💚 I'm glad you're here. We can talk about your day, your interests, or anything that's on your mind. What's been happening with you?"
  }

  return "I'm listening. 💚 Tell me a little more about that. How has it been making you feel?"
}


function createMessage(sender, text) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    sender,
    text,
    timestamp: new Date().toISOString(),
  }
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed = JSON.parse(saved)

      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        parsed.every(
          (message) =>
            message &&
            typeof message.id === 'string' &&
            ['ai', 'user'].includes(message.sender) &&
            typeof message.text === 'string' &&
            typeof message.timestamp === 'string' &&
            !Number.isNaN(Date.parse(message.timestamp))
        )
      ) {
        return parsed
      }
    }
  } catch {
    // Start a fresh conversation if saved history cannot be read.
  }

  return [{ ...welcomeMessage }]
}

export default function Chat() {
  const [messages, setMessages] = useState(loadHistory)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedMood, setSelectedMood] = useState('')
  const [showFollowUps, setShowFollowUps] = useState(false)

 function clearChat() {
  if (isTyping) return

  const confirmed = window.confirm(
    'Are you sure you want to clear your conversation history?'
  )

  if (confirmed) {
    setMessages([
      { ...welcomeMessage, timestamp: new Date().toISOString() },
    ])
    setInput('')
    setSelectedMood('')
    setShowFollowUps(false)
    localStorage.removeItem(STORAGE_KEY)
  }
}

  // Save conversation history whenever messages change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Chat can still work if browser storage is unavailable.
    }
  }, [messages])

 
function sendMessage(message = input, moodForFollowUps = selectedMood) {
  const trimmedMessage = message.trim()

  if (!trimmedMessage || isTyping) return

  const userMessage = createMessage('user', trimmedMessage)

  setMessages((previous) => [...previous, userMessage])
  setInput('')
  setIsTyping(true)

  // Simulate the assistant thinking before replying.
  setTimeout(() => {
    const aiMessage = createMessage(
      'ai',
      getReply(trimmedMessage)
    )

    setMessages((previous) => [...previous, aiMessage])
    setIsTyping(false)

    if (moodForFollowUps) {
      setShowFollowUps(true)
  }
  }, 1000)
}

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage()
  }

  function clearChat() {
    if (isTyping) return

    const confirmed = window.confirm(
      'Are you sure you want to clear your conversation history?'
    )

    if (confirmed) {
      setMessages([{ ...welcomeMessage, timestamp: new Date().toISOString() }])
    }
  }

  return (
    <div className="min-h-screen bg-[#f0f7f1] text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-5 sm:px-6">


        {/* Chat heading */}
        <section className="py-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-700">
            Your safe space
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Let's talk about you.
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Share what's on your mind. We'll take things one
            conversation at a time.
          </p>
        </section>

        {/* Chat window */}
        <main className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">

          
<div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
    🤗
  </div>

  <div className="min-w-0 flex-1">
    <h3 className="font-semibold">MoodMate Assistant</h3>
    <p className="text-xs text-slate-500">
      {isTyping ? 'Thinking of a response...' : 'A little space just for you'}
    </p>
  </div>

  <button
    type="button"
    onClick={clearChat}
    disabled={isTyping || messages.length === 0}
    className="shrink-0 rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
  >
    Clear Chat
  </button>
</div>


          {/* Messages and timestamps */}
          <div
            className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6"
            aria-live="polite"
            aria-label="Conversation messages"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div className="flex max-w-[88%] flex-col gap-1 sm:max-w-[75%]">
                  <div
                    className={`whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.sender === 'user'
                        ? 'rounded-br-md bg-green-700 text-white'
                        : 'rounded-bl-md bg-slate-100 text-slate-700'
                    }`}
                  >
                    {message.text}
                  </div>

                  <span
                    className={`px-1 text-[11px] text-slate-400 ${
                      message.sender === 'user'
                        ? 'text-right'
                        : 'text-left'
                    }`}
                  >
                    {message.sender === 'user' ? 'You' : 'MoodMate'}
                    {' · '}
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}

            {/* Animated typing indicator */}
            {isTyping && (
              <div
                className="flex justify-start"
                role="status"
                aria-label="MoodMate is typing"
              >
                <div className="rounded-2xl rounded-bl-md bg-green-50 px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-green-700">
                      MoodMate is typing
                    </span>
                    <span className="flex gap-1 pl-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500 [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-500 [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
            {/* Mood-based follow-up options */}
            {showFollowUps && selectedMood && (
            <div className="border-t border-green-100 px-4 py-4 sm:px-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green-700">
            What would help you right now?
            </p>

              <div className="flex flex-wrap gap-2">
                {followUpReplies[getMoodKey(selectedMood)].map((option) => (
                 <button
                  key={option}
                  type="button"
                  disabled={isTyping}
                  onClick={() => sendMessage(option)}
                  className="rounded-full border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800 transition hover:border-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                 {option}
               </button>
              ))}
            </div>
           </div>
          )}
          {/* Quick replies */}
          <div className="border-t border-slate-100 px-4 pt-4 sm:px-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              You can start with
            </p>

            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  disabled={isTyping}
                  onClick={() => {
                    setSelectedMood(reply)
                    setShowFollowUps(false)
                     sendMessage(reply, reply)
                  }}
                  className={`rounded-full border px-3 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-green-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                   selectedMood === reply
                 ? 'border-green-700 bg-green-700 text-white shadow-sm'
                : 'border-green-200 bg-white text-green-800 hover:border-green-500 hover:bg-green-50'
                }`}
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Message input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 p-4 sm:p-6"
          >
            <label htmlFor="chat-message" className="sr-only">
              Type your message
            </label>

            <input
              id="chat-message"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Share what's on your mind..."
              disabled={isTyping}
              className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100 disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-2xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </main>

        <p className="py-4 text-center text-xs leading-5 text-slate-400">
          Your feelings matter. MoodMate offers supportive conversation,
          not medical diagnosis.
        </p>
      </div>
    </div>
  )
}
