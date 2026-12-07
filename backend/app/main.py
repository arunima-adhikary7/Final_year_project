from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI application
app = FastAPI(
    title="MoodMate AI Backend",
    description="Face detection and emotion recognition API",
    version="1.0.0"
)

# Allow communication with React frontend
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

# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to MoodMate AI Backend!",
        "status": "Running"
    }

# Health check route
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "MoodMate"
    }
from .emotion_service import analyze_image
from fastapi import UploadFile, File, HTTPException


@app.post("/analyze-emotion")
async def analyze_emotion(image: UploadFile = File(...)):

    # Check whether the uploaded file is an image
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image"
        )

    # Read uploaded image
    image_bytes = await image.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty"
        )

    try:
        result = analyze_image(image_bytes)
        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )