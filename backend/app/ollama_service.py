
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
MODEL_NAME = os.getenv("OLLAMA_MODEL", "llama3.2:latest")


async def generate_mood_checkin(emotion, confidence=0.0):
    messages = [
        {
            "role": "system",
            "content": """
You are MoodMate, a warm and empathetic AI companion.

Your task is to START the conversation after facial emotion detection.

Rules:
- Mention the detected emotion naturally in your opening message.
- Ask the user a relevant, gentle question about how they are feeling.
- Never claim that facial emotion detection is always correct.
- Use phrases like 'You seem...', 'I noticed an expression that may suggest...'.
- Do not assume the user actually feels that emotion.
- Be warm, caring and conversational.
- Keep the opening message to 1-2 sentences.
- Do not give advice before understanding the situation.
"""
        },
        {
            "role": "user",
            "content": f"""
Detected emotion: {emotion}
Detection confidence: {confidence:.0%}

Generate MoodMate's first conversational question.
"""
        }
    ]

    return await generate_response(messages)


async def check_ollama():
    try:
        async with httpx.AsyncClient(timeout=5) as http:
            response = await http.get(f"{OLLAMA_BASE_URL}/api/tags")
            response.raise_for_status()
            return True
    except httpx.HTTPError:
        return False


async def generate_response(messages):
    try:
        async with httpx.AsyncClient(timeout=120) as http:
            response = await http.post(
                f"{OLLAMA_BASE_URL}/api/chat",
                json={
                    "model": MODEL_NAME,
                    "messages": messages,
                    "stream": False,
                    "options": {
                        "temperature": 0.7,
                        "num_predict": 200
                    }
                }
            )

            response.raise_for_status()
            reply = response.json().get("message", {}).get("content")

            if not reply:
                raise ValueError("Empty Ollama response")

            return reply.strip()

    except httpx.TimeoutException:
        raise TimeoutError("Ollama response timed out")

    except httpx.ConnectError:
        raise ConnectionError("Ollama is not running")

    except httpx.HTTPStatusError as error:
        print("Ollama error:", error.response.text)
        raise RuntimeError("Ollama model request failed")

    except httpx.HTTPError as error:
        print("Connection error:", repr(error))
        raise RuntimeError("Could not connect to Ollama")


async def get_moodmate_response(
    user_message,
    emotion="Neutral",
    confidence=0.0,
    history=None,
    is_proactive_checkin=False
):
    emotion_support = {
        "sad": "Comfort the user, validate their feelings and gently ask what happened.",
        "angry": "Stay calm, acknowledge their frustration and understand what upset them.",
        "fear": "Reassure the user, understand their worries and offer gentle support.",
        "disgust": "Acknowledge their discomfort and listen without judging.",
        "happy": "Celebrate their happiness and encourage them to share what happened.",
        "surprise": "Show curiosity and help them process the unexpected event.",
        "neutral": "Be friendly, natural and conversational."
    }

    guidance = emotion_support.get(
        emotion.lower(),
        "Be warm, supportive and understand the user's feelings."
    )

    system_prompt = f"""
You are MoodMate, a caring and empathetic AI companion.

Detected facial emotion: {emotion}
Detection confidence: {confidence:.0%}

Your emotional support approach:
{guidance}

Your responsibilities:
- Understand the user's actual feelings and problems.
- Acknowledge their feelings before giving advice.
- Ask gently what happened when appropriate.
- Give relevant comfort based on what the user shares.
- Remember the conversation context.
- Never judge, blame or criticize.
- Never assume facial expressions reveal actual feelings.
- Always believe the user's own description of their mood.
- Never force positivity.
- Keep replies natural, warm and around 2-4 sentences.
- Do not use bullet points in normal conversation.
- Never diagnose mental-health conditions.
- For self-harm or immediate danger, encourage immediate
  help from a trusted person or emergency services.
- In India, Tele-MANAS is available at 14416.
"""

    messages = [
        {"role": "system", "content": system_prompt}
    ]

    for msg in (history or [])[-8:]:
        if not msg.get("text", "").strip():
            continue

        role = (
            "assistant"
            if msg.get("role", "").lower() in ("ai", "assistant", "model")
            else "user"
        )

        messages.append({
            "role": role,
            "content": msg["text"].strip()
        })

    if is_proactive_checkin:
        prompt = (
            f"Start a gentle, optional check-in. The facial analysis "
            f"detected {emotion}, but do not assume how the user feels. "
            f"Ask how they are doing."
        )
    else:
        prompt = user_message.strip()

    messages.append({
        "role": "user",
        "content": prompt
    })

    return await generate_response(messages)
