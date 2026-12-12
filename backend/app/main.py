
from typing import List, Optional

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from .emotion_service import analyze_image
from .ollama_service import check_ollama, get_moodmate_response, MODEL_NAME
from .ollama_service import generate_mood_checkin
app = FastAPI(
    title="MoodMate AI Backend",
    description="Emotion Recognition and AI Companion",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

latest_emotion = {
    "emotion": "Neutral",
    "confidence": 0.0
}


@app.get("/")
def home():
    return {"message": "MoodMate Backend Running!"}


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "ollama": await check_ollama(),
        "model": MODEL_NAME,
        "emotion": latest_emotion
    }

@app.post("/analyze-emotion")
async def analyze_emotion(image: UploadFile = File(...)):
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(400, "Upload a valid image")

    image_bytes = await image.read()

    if not image_bytes:
        raise HTTPException(400, "Image is empty")

    try:
        result = await run_in_threadpool(analyze_image, image_bytes)

        if not isinstance(result, dict):
            raise ValueError("Invalid emotion response")

        emotion = result.get("emotion")
        confidence = result.get("confidence", 0.0)

        if not emotion:
            predictions = result.get("predictions", [])
            if predictions:
                emotion = predictions[0].get("emotion")
                confidence = predictions[0].get("confidence", confidence)

        if not emotion:
            raise ValueError("No emotion detected")

        confidence = float(confidence)
        confidence = confidence / 100 if confidence > 1 else confidence
        confidence = max(0.0, min(1.0, confidence))

        latest_emotion.update({
            "emotion": str(emotion),
            "confidence": confidence
        })

        opening_message = await generate_mood_checkin(
            emotion=str(emotion),
            confidence=confidence
        )

        return {
            "success": True,
            "emotion": str(emotion),
            "confidence": confidence,
            "opening_message": opening_message
        }

    except ValueError as error:
        raise HTTPException(400, str(error))

    except (ConnectionError, TimeoutError, RuntimeError) as error:
        raise HTTPException(503, str(error))

    except Exception as error:
        print("Emotion error:", repr(error))
        raise HTTPException(500, "Emotion detection failed")

class Message(BaseModel):
    role: str
    text: str


class ChatRequest(BaseModel):
    user_message: Optional[str] = None
    detected_emotion: str = "unknown"
    confidence: float = 0.0
    history: List[Message] = Field(default_factory=list)
    is_proactive_checkin: bool = False


@app.post("/chat")
async def chat_with_moodmate(req: ChatRequest):

    if not req.is_proactive_checkin and not (
        req.user_message and req.user_message.strip()
    ):
        raise HTTPException(400, "Please provide a message")

    emotion = (
        latest_emotion["emotion"]
        if req.detected_emotion.lower() == "unknown"
        else req.detected_emotion
    )

    confidence = (
        latest_emotion["confidence"]
        if req.detected_emotion.lower() == "unknown"
        else req.confidence
    )

    confidence = confidence / 100 if confidence > 1 else confidence
    confidence = max(0.0, min(1.0, confidence))

    try:
        reply = await get_moodmate_response(
            user_message=req.user_message or "",
            emotion=emotion,
            confidence=confidence,
            history=[
                msg.model_dump()
                for msg in req.history
            ],
            is_proactive_checkin=req.is_proactive_checkin
        )

        return {
            "reply": reply,
            "emotion_used": emotion
        }

    except (ConnectionError, TimeoutError, RuntimeError, ValueError) as error:
        raise HTTPException(503, str(error))
