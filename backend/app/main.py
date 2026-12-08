import os
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool
from openai import AsyncOpenAI

from .emotion_service import analyze_image

# -----------------------------------------
# ENVIRONMENT CONFIGURATION
# -----------------------------------------

load_dotenv()

mistral_api_key = os.getenv("MISTRAL_API_KEY")

client = (
    AsyncOpenAI(
        base_url="https://mistral.ai",
        api_key=mistral_api_key,
    )
    if mistral_api_key
    else None
)

MODEL_NAME = "mistral-small-latest"

# -----------------------------------------
# FASTAPI APPLICATION
# -----------------------------------------

app = FastAPI(
    title="MoodMate AI Backend",
    description="Face detection, emotion recognition and AI companion API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# -----------------------------------------
# LATEST EMOTION STATE
# -----------------------------------------

latest_emotion_state = {
    "emotion": "Neutral",
    "confidence": 0.0
}

# -----------------------------------------
# HOME ROUTES
# -----------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to MoodMate AI Backend!",
        "status": "Running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "MoodMate",
        "latest_emotion": latest_emotion_state,
        "mistral_configured": client is not None
    }

# -----------------------------------------
# EMOTION DETECTION
# -----------------------------------------

@app.post("/analyze-emotion")
async def analyze_emotion(image: UploadFile = File(...)):
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Please upload a valid image")

    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded image is empty")

    try:
        result = await run_in_threadpool(analyze_image, image_bytes)

        if not isinstance(result, dict):
            raise ValueError("Invalid emotion detection response")

        emotion = result.get("emotion")
        confidence = result.get("confidence", 0.0)

        if not emotion:
            predictions = result.get("predictions", [])
            if predictions and isinstance(predictions[0], dict):
                emotion = predictions[0].get("emotion")
                confidence = predictions[0].get("confidence", confidence)

        if emotion:
            confidence = float(confidence)
            if 1 < confidence <= 100:
                confidence /= 100
            confidence = max(0.0, min(1.0, confidence))

            latest_emotion_state["emotion"] = str(emotion)
            latest_emotion_state["confidence"] = confidence

        return result

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        print("Emotion detection error:", repr(error))
        raise HTTPException(status_code=500, detail="Emotion detection failed")

# -----------------------------------------
# CHAT REQUEST MODELS
# -----------------------------------------

class Message(BaseModel):
    role: str
    text: str

class ChatRequest(BaseModel):
    user_message: Optional[str] = None
    detected_emotion: str = "unknown"
    confidence: float = 0.0
    history: List[Message] = Field(default_factory=list)
    is_proactive_checkin: bool = False

# -----------------------------------------
# MISTRAL CHAT ENDPOINT
# -----------------------------------------

@app.post("/chat")
async def chat_with_moodmate(req: ChatRequest):
    if client is None:
        raise HTTPException(
            status_code=503,
            detail="MISTRAL_API_KEY is missing in your .env file"
        )

    if not req.is_proactive_checkin and not (req.user_message and req.user_message.strip()):
        raise HTTPException(status_code=400, detail="Please provide a message")

    if req.detected_emotion in ("unknown", "", None):
        emotion = latest_emotion_state["emotion"]
        confidence = latest_emotion_state["confidence"]
    else:
        emotion = req.detected_emotion
        confidence = req.confidence
        if confidence > 1:
            confidence /= 100
        confidence = max(0.0, min(1.0, confidence))

    system_instruction = f"""
    You are MoodMate, a warm, empathetic and supportive AI companion.
    Detected facial expression: {emotion} (Confidence: {confidence:.0%}).

    Guidelines:
    1. Gently adapt your tone to match {emotion}:
       - Sad/Fear/Disgust: Be soft, validating, and deeply comforting.
       - Angry: Stay calm, patient, and non-judgmental.
       - Happy/Surprise: Be warm and encouraging.
       - Neutral: Be friendly and conversational.
    2. Validate feelings before suggesting solutions.
    3. Keep replies concise (2-3 sentences), warm, and human-like—no bullet points.
    4. Never diagnose medical/mental-health conditions. If self-harm or immediate danger is mentioned, provide care and crisis info (Tele-MANAS: 14416 in India).
    """

    messages = [{"role": "system", "content": system_instruction}]

    for msg in req.history[-8:]:
        if not msg.text or not msg.text.strip():
            continue
        role = "assistant" if msg.role.lower() in ("model", "assistant", "ai") else "user"
        messages.append({"role": role, "content": msg.text.strip()})

    if req.is_proactive_checkin:
        prompt_text = (
            f"Start a gentle, optional check-in with the user. Mention softly that their "
            f"expression looked a bit {emotion.lower()}, without assuming how they feel, and ask how they are doing."
        )
    else:
        prompt_text = req.user_message.strip()

    messages.append({"role": "user", "content": prompt_text})

    try:
        response = await client.chat.completions.create(
            model=MODEL_NAME,
            messages=messages,
            temperature=0.7,
            max_tokens=200,
        )

        reply = response.choices[0].message.content
        if not reply:
            raise HTTPException(status_code=502, detail="Mistral returned an empty response")

        return {
            "reply": reply.strip(),
            "emotion_used": emotion
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Mistral error:", repr(error))
        raise HTTPException(
            status_code=500,
            detail=f"Mistral error: {str(error)}"
        )
