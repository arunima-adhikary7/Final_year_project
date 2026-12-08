import Chat from '../components/Chat'
import { useLocation } from 'react-router-dom'

function Conversation() {
  const location = useLocation()

  const mood = location.state?.mood || ''
  const confidence = location.state?.confidence ?? 0.85

  return (
    <Chat
      initialMood={mood}
      initialConfidence={confidence}
    />
  )
}

export default Conversation