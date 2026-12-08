
import cv2
import numpy as np

from pathlib import Path
from emotiefflib.facial_analysis import EmotiEffLibRecognizer


# -----------------------------------------
# 1. Locate the YuNet model
# -----------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent

FACE_MODEL_PATH = (
    BASE_DIR / "models" / "face_detection_yunet_2023mar.onnx"
)


# -----------------------------------------
# 2. Load YuNet face detector
# -----------------------------------------

if not FACE_MODEL_PATH.exists():
    raise FileNotFoundError(
        f"YuNet model not found: {FACE_MODEL_PATH}"
    )

face_detector = cv2.FaceDetectorYN.create(
    str(FACE_MODEL_PATH),
    "",
    (320, 320),
    0.8,
    0.3,
    5000
)


# -----------------------------------------
# 3. Load emotion recognition model
# -----------------------------------------

emotion_model = EmotiEffLibRecognizer(
    engine="onnx",
    model_name="enet_b0_8_best_vgaf"
)

print("MoodMate AI models loaded successfully!")


# -----------------------------------------
# 4. Main image analysis function
# -----------------------------------------

def analyze_image(image_bytes: bytes):

    # Convert uploaded image bytes into an OpenCV image
    image_array = np.frombuffer(image_bytes, np.uint8)

    frame = cv2.imdecode(
        image_array,
        cv2.IMREAD_COLOR
    )

    if frame is None:
        raise ValueError("Invalid image uploaded")

    height, width = frame.shape[:2]

    # Set YuNet input dimensions
    face_detector.setInputSize((width, height))

    # Detect faces
    _, faces = face_detector.detect(frame)

    results = []

    if faces is not None:

        for index, face in enumerate(faces):

            # Extract face coordinates
            x, y, w, h = face[:4].astype(int)

            # Keep coordinates within image boundaries
            x1 = max(0, int(x))
            y1 = max(0, int(y))
            x2 = min(width, int(x + w))
            y2 = min(height, int(y + h))

            # Crop the face
            face_image = frame[y1:y2, x1:x2]

            if face_image.size == 0:
                continue

            # Convert BGR to RGB
            face_rgb = cv2.cvtColor(
                face_image,
                cv2.COLOR_BGR2RGB
            )

            # Predict facial expression
            labels, scores = emotion_model.predict_emotions(
                face_rgb,
                logits=False
            )

            emotion = str(labels[0])

            confidence = float(
                np.asarray(scores[0]).max()
            ) * 100

            # Store prediction using native Python types
            results.append({
                "face_number": int(index + 1),
                "emotion": emotion,
                "confidence": round(confidence, 2),
                "bounding_box": {
                    "x": int(x1),
                    "y": int(y1),
                    "width": int(x2 - x1),
                    "height": int(y2 - y1)
                }
            })

    return {
        "faces_detected": int(len(results)),
        "predictions": results
    }
