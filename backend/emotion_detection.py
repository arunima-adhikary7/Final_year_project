import cv2
from emotiefflib.facial_analysis import EmotiEffLibRecognizer

# ---------------------------------
# 1. Load the YuNet face detector
# ---------------------------------

face_model_path = "models/face_detection_yunet_2023mar.onnx"

face_detector = cv2.FaceDetectorYN.create(
    face_model_path,
    "",
    (320, 320),
    0.8,
    0.3,
    5000
)

# ---------------------------------
# 2. Load HSEmotion model
# ---------------------------------

emotion_model = EmotiEffLibRecognizer(
    engine="onnx",
    model_name="enet_b0_8_best_vgaf"
)

print("HSEmotion model loaded successfully!")

# ---------------------------------
# 3. Open webcam
# ---------------------------------

camera = cv2.VideoCapture(0)

if not camera.isOpened():
    print("Error: Could not open webcam")
    exit()

print("Webcam started! Press Q to quit.")

# ---------------------------------
# 4. Process webcam frames
# ---------------------------------

while True:

    success, frame = camera.read()

    if not success:
        print("Could not read webcam frame")
        break

    height, width = frame.shape[:2]

    face_detector.setInputSize((width, height))

    # Detect faces
    _, faces = face_detector.detect(frame)

    if faces is not None:

        for face in faces:

            x, y, w, h = face[:4].astype(int)

            # Keep coordinates inside the image
            x1 = max(0, x)
            y1 = max(0, y)
            x2 = min(width, x + w)
            y2 = min(height, y + h)

            # Crop the detected face
            face_image = frame[y1:y2, x1:x2]

            if face_image.size == 0:
                continue

            # Convert BGR image to RGB
            face_rgb = cv2.cvtColor(
                face_image,
                cv2.COLOR_BGR2RGB
            )

            # Predict facial expression
            labels, scores = emotion_model.predict_emotions(
                face_rgb,
                logits=False
            )

            emotion = labels[0]
            confidence = float(scores[0].max()) * 100

            # Draw rectangle around face
            cv2.rectangle(
                frame,
                (x1, y1),
                (x2, y2),
                (0, 255, 0),
                2
            )

            # Display prediction
            display_text = f"{emotion}: {confidence:.1f}%"

            cv2.putText(
                frame,
                display_text,
                (x1, max(25, y1 - 10)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                (0, 255, 0),
                2
            )

    # Display webcam window
    cv2.imshow(
        "MoodMate - Emotion Recognition",
        frame
    )

    # Press Q to exit
    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

# ---------------------------------
# 5. Close webcam
# ---------------------------------

camera.release()
cv2.destroyAllWindows()

print("Emotion detection stopped.")