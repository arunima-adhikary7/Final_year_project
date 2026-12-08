
const API_URL = "http://127.0.0.1:8000";

// Send a camera frame to the Python backend
export async function analyzeEmotion(imageBlob) {
  const formData = new FormData();

  formData.append("image", imageBlob, "camera-frame.jpg");

  const response = await fetch(`${API_URL}/analyze-emotion`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Emotion analysis failed");
  }

  return data;
}

// Send a message to MoodMate AI
export async function chatWithMoodMate({
  message,
  emotion = "unknown",
  confidence = 0,
  history = [],
  proactive = false,
}) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_message: message || null,
      detected_emotion: emotion,
      confidence,
      history,
      is_proactive_checkin: proactive,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Chat request failed");
  }

  return data;
}
