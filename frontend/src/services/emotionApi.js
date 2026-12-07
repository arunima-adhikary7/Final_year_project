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