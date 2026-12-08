
import { useEffect, useRef, useState } from 'react'

const API_URL = 'http://127.0.0.1:8000'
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

function getMoodKey(mood = '') {
  const normalizedMood = mood.toLowerCase()

  if (normalizedMood.includes('happy')) return 'happy'
  if (normalizedMood.includes('sad')) return 'sad'
  if (normalizedMood.includes('stress')) return 'stressed'
  if (normalizedMood.includes('angry')) return 'angry'
  if (normalizedMood.includes('fear')) return 'sad'
  if (normalizedMood.includes('disgust')) return 'sad'
  if (normalizedMood.includes('calm')) return 'calm'

  return 'talk'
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
    // Start a fresh conversation.
  }

  return [{ ...welcomeMessage }]
}

export default function Chat({
  initialMood = '',
  initialConfidence = 0.85,
}) {
  const [messages, setMessages] = useState(loadHistory)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const [selectedMood, setSelectedMood] = useState(initialMood)
  const [showFollowUps, setShowFollowUps] = useState(Boolean(initialMood))

  const messagesEndRef = useRef(null)
  const proactiveStartedRef = useRef(false)
  const requestLockRef = useRef(false)

  // Keep the latest messages available to API requests.
  const messagesRef = useRef(messages)

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  // Save chat history.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Storage may be unavailable.
    }
  }, [messages])

  // Scroll to latest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages, isTyping])

  // Convert local messages into Gemini conversation history.
  function getApiHistory(history) {
    return history.slice(-12).map((message) => ({
      role: message.sender === 'ai' ? 'model' : 'user',
      text: message.text,
    }))
  }

  // Send a request to the FastAPI Gemini endpoint.
  async function callMoodMateAPI({
    message = null,
    mood = selectedMood || initialMood || 'unknown',
    confidence = initialConfidence,
    history = messagesRef.current,
    proactive = false,
  }) {
    const response = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user_message: message,
        detected_emotion: mood,
        confidence,
        history: getApiHistory(history),
        is_proactive_checkin: proactive,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Chat request failed')
    }

    if (!data.reply) {
      throw new Error('MoodMate returned an empty response')
    }

    return data.reply
  }

  // Automatically start a gentle check-in for negative expressions.
  async function triggerProactiveCheckin(mood) {
    if (requestLockRef.current) return

    requestLockRef.current = true
    setIsTyping(true)

    try {
      const reply = await callMoodMateAPI({
        mood,
        confidence: initialConfidence,
        history: messagesRef.current,
        proactive: true,
      })

      const aiMessage = createMessage('ai', reply)

      setMessages((previous) => [...previous, aiMessage])
    } catch (error) {
      console.error('Proactive check-in failed:', error)

      setMessages((previous) => [
        ...previous,
        createMessage(
          'ai',
          "Hey, I'm here whenever you'd like to talk. 💚 Take your time."
        ),
      ])
    } finally {
      requestLockRef.current = false
      setIsTyping(false)
    }
  }

  // Handle mood received from camera navigation.
  useEffect(() => {
    if (!initialMood) return

    setSelectedMood(initialMood)
    setShowFollowUps(true)

    if (proactiveStartedRef.current) return

    const normalizedMood = initialMood.toLowerCase()

    const needsConsoling = [
      'sad',
      'angry',
      'fear',
      'disgust',
      'stress',
    ].some((mood) => normalizedMood.includes(mood))

    if (needsConsoling) {
      proactiveStartedRef.current = true
      triggerProactiveCheckin(initialMood)
    }
  }, [initialMood])

  // Send a normal user message to Gemini.
  async function sendMessage(
    message = input,
    moodForFollowUps = selectedMood
  ) {
    const trimmedMessage = message.trim()

    if (!trimmedMessage || requestLockRef.current) return

    requestLockRef.current = true

    const userMessage = createMessage('user', trimmedMessage)

    const updatedHistory = [
      ...messagesRef.current,
      userMessage,
    ]

    messagesRef.current = updatedHistory
    setMessages(updatedHistory)
    setInput('')
    setIsTyping(true)

    try {
      const reply = await callMoodMateAPI({
        message: trimmedMessage,
        mood: moodForFollowUps || initialMood || 'unknown',
        confidence: initialConfidence,
        history: updatedHistory.slice(0, -1),
      })

      const aiMessage = createMessage('ai', reply)

      setMessages((previous) => [
        ...previous,
        aiMessage,
      ])

      if (moodForFollowUps) {
        setShowFollowUps(true)
      }
    } catch (error) {
      console.error('Chat error:', error)

      setMessages((previous) => [
        ...previous,
        createMessage(
          'ai',
          "I'm having trouble connecting to my brain right now, but I'm still here with you. 💚 Please check whether the backend server is running."
        ),
      ])
    } finally {
      requestLockRef.current = false
      setIsTyping(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage()
  }

  function clearChat() {
    if (requestLockRef.current) return

    const confirmed = window.confirm(
      'Are you sure you want to clear your conversation history?'
    )

    if (confirmed) {
      const freshMessages = [
        { ...welcomeMessage, timestamp: new Date().toISOString() },
      ]

      messagesRef.current = freshMessages
      setMessages(freshMessages)
      setInput('')
      setSelectedMood('')
      setShowFollowUps(false)

      proactiveStartedRef.current = true

      localStorage.removeItem(STORAGE_KEY)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f0f7f1] text-slate-800">
      <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col px-4 py-5 sm:px-6">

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

          {initialMood && (
            <p className="mt-3 text-sm font-medium text-green-700">
              Detected facial expression: {initialMood}
            </p>
          )}
        </section>

        {/* Chat window */}
        <main className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">

          {/* Chat header */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
              🤗
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">
                MoodMate Assistant
              </h3>

              <p className="text-xs text-slate-500">
                {isTyping
                  ? 'Thinking of a response...'
                  : 'A little space just for you'}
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

          {/* Messages */}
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

            {/* Typing indicator */}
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

            <div ref={messagesEndRef} />
          </div>

          {/* Follow-up options */}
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

          {/* Input */}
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
