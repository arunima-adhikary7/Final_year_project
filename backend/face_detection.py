import cv2

# Load the YuNet face detection model
model_path = "models/face_detection_yunet_2023mar.onnx"

detector = cv2.FaceDetectorYN.create(
    model_path,
    "",
    (320, 320),
    0.8,
    0.3,
    5000
)

# Open the webcam
camera = cv2.VideoCapture(0)

if not camera.isOpened():
    print("Error: Could not open webcam")
    exit()

print("Webcam started! Press Q to quit.")

while True:
    # Capture a frame
    success, frame = camera.read()

    if not success:
        print("Could not read webcam frame")
        break

    # Get image dimensions
    height, width = frame.shape[:2]

    # Update detector input size
    detector.setInputSize((width, height))

    # Detect faces
    _, faces = detector.detect(frame)

    # Draw rectangle around detected faces
    if faces is not None:
        for face in faces:
            x, y, w, h = face[:4].astype(int)

            cv2.rectangle(
                frame,
                (x, y),
                (x + w, y + h),
                (0, 255, 0),
                2
            )

            cv2.putText(
                frame,
                "Face Detected",
                (x, y - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                (0, 255, 0),
                2
            )

    # Display webcam
    cv2.imshow("MoodMate - YuNet Face Detection", frame)

    # Press Q to exit
    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

# Release webcam
camera.release()
cv2.destroyAllWindows()