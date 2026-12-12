import { useEffect, useRef, useState } from "react";
import { analyzeEmotion } from "../services/emotionApi";
import { useNavigate } from "react-router-dom";
export default function CameraAccess() {
  const navigate = useNavigate();
  // Camera references
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Scanning references
  const analysisInProgressRef = useRef(false);
  const cameraActiveRef = useRef(false);
  const cameraSessionRef = useRef(0);

  // Component states
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  const [prediction, setPrediction] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  // ----------------------------------
  // START CAMERA
  // ----------------------------------

  const startCamera = async () => {
    setError("");
    setAnalysisError("");
    setPrediction(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setError(
        "Camera access requires localhost or a secure HTTPS connection."
      );
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      cameraSessionRef.current += 1;
      cameraActiveRef.current = true;

      setStatus("scanning");
    } catch (err) {
      console.error("Camera error:", err);

      if (
        err.name === "NotAllowedError" ||
        err.name === "PermissionDeniedError"
      ) {
        setError(
          "Camera permission was denied. Please allow camera access using the camera icon or Chrome site settings, then try again."
        );
      } else if (err.name === "NotFoundError") {
        setError("No camera was found on your device.");
      } else {
        setError("Unable to open the camera. Please try again.");
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;

      cameraActiveRef.current = false;
      setStatus("error");
    }
  };

  // ----------------------------------
  // AUTOMATIC FRAME SCANNING
  // ----------------------------------

  const scanCameraFrame = async () => {
    const video = videoRef.current;

    // Check whether camera is active and ready
    if (
      !cameraActiveRef.current ||
      !video ||
      !video.videoWidth ||
      !video.videoHeight
    ) {
      return;
    }

    // Prevent overlapping backend requests
    if (analysisInProgressRef.current) {
      return;
    }

    analysisInProgressRef.current = true;

    const currentSession = cameraSessionRef.current;

    setAnalysisLoading(true);
    setAnalysisError("");

    try {
      // Create a temporary canvas
      const canvas = document.createElement("canvas");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Could not prepare camera frame.");
      }

      // Capture the current video frame
      context.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
      );

      // Convert frame into JPEG
      const imageBlob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 0.8);
      });

      if (!imageBlob) {
        throw new Error("Could not capture camera frame.");
      }

      // Send frame to FastAPI backend
      const result = await analyzeEmotion(imageBlob);

      // Only update results for the active camera session
      if (
        cameraActiveRef.current &&
        cameraSessionRef.current === currentSession
      ) {
        const predictions = Array.isArray(result.predictions)
          ? result.predictions
          : [];
        const emotion = result.emotion ?? predictions[0]?.emotion;
        const confidence =
          result.confidence ?? predictions[0]?.confidence ?? 0;

        setPrediction({
          ...result,
          faces_detected:
            result.faces_detected ?? (emotion ? 1 : 0),
          predictions:
            predictions.length > 0
              ? predictions
              : emotion
              ? [{ emotion, confidence }]
              : [],
        });

        if (emotion) {
          navigate("/conversation", {
            state: {
              mood: emotion,
              confidence,
            },
          });
        }
      }
    } catch (err) {
      console.error("Emotion scanning error:", err);

      if (
        cameraActiveRef.current &&
        cameraSessionRef.current === currentSession
      ) {
        setAnalysisError(
          err.message || "Emotion analysis failed."
        );
      }
    } finally {
      analysisInProgressRef.current = false;

      if (
        cameraActiveRef.current &&
        cameraSessionRef.current === currentSession
      ) {
        setAnalysisLoading(false);
      }
    }
  };

  // ----------------------------------
  // STOP CAMERA
  // ----------------------------------

  const stopCamera = () => {
    cameraActiveRef.current = false;

    // Invalidate results from the previous session
    cameraSessionRef.current += 1;

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setStatus("idle");
    setError("");
    setPrediction(null);
    setAnalysisError("");
    setAnalysisLoading(false);
  };

  // ----------------------------------
  // CLEANUP WHEN COMPONENT UNMOUNTS
  // ----------------------------------

  useEffect(() => {
    return () => {
      cameraActiveRef.current = false;
      cameraSessionRef.current += 1;

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  // ----------------------------------
  // AUTOMATIC SCANNING TIMER
  // ----------------------------------

  useEffect(() => {
    if (status !== "scanning") {
      return;
    }

    // Scan a camera frame every 2 seconds
    const scanInterval = setInterval(() => {
      scanCameraFrame();
    }, 2000);

    return () => {
      clearInterval(scanInterval);
    };
  }, [status]);

  // ----------------------------------
  // CAMERA PAGE UI
  // ----------------------------------

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F7F9F3] px-4 py-6 text-[#355440] sm:px-8">

      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E4EEDF]/70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#DDEBDD]/70 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col items-center">

        {/* BACK BUTTON */}

        <div className="flex w-full items-center">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              window.history.back();
            }}
            className="rounded-full border border-[#E0E9DC] bg-white/80 px-4 py-2 text-sm text-[#57735D] transition hover:bg-[#EAF1E6]"
          >
            ← Back
          </button>
        </div>

        {/* PAGE HEADING */}

        <header className="mt-8 max-w-2xl text-center sm:mt-10">

          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3EEDF] text-2xl">
            🌿
          </div>

          <p className="text-xs font-semibold tracking-[0.25em] text-[#79947A]">
            YOUR PERSONAL AI COMPANION
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#355440] sm:text-5xl">
            {status === "scanning"
              ? "Let's focus on you."
              : "Let's check in with you."}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#788B7A] sm:text-base">
            {status === "scanning"
              ? "Take a comfortable moment for yourself."
              : "When you're ready, enable your camera to begin."}
          </p>

        </header>

        {/* CAMERA PREVIEW */}

        <section className="mt-8 flex w-full flex-1 flex-col items-center sm:mt-10">

          <div className="relative flex w-full max-w-[340px] items-center justify-center sm:max-w-[390px]">

            {/* OUTER ANIMATION */}

            <div
              className={`absolute aspect-square w-full rounded-full border border-[#DCE8D9] ${
                status === "scanning" ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "12s" }}
            />

            <div
              className={`absolute aspect-square w-[94%] rounded-full border-[3px] border-dashed border-[#B8D0B6] ${
                status === "scanning" ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "18s" }}
            />

            {/* VIDEO */}

            <div className="relative aspect-square w-[88%] overflow-hidden rounded-full border-[5px] border-white bg-[#EAF1E6] shadow-[0_15px_50px_rgba(73,111,76,0.15)]">

              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                aria-label="Live camera preview"
                className={`h-full w-full object-cover ${
                  status === "scanning" ? "block" : "hidden"
                }`}
              />

              {/* CAMERA NOT ACTIVE */}

              {status !== "scanning" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">

                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
                    {status === "loading" ? "🌱" : "📷"}
                  </div>

                  <h2 className="text-base font-semibold text-[#45644B]">
                    {status === "loading"
                      ? "Connecting..."
                      : status === "error"
                      ? "Camera unavailable"
                      : "Your camera awaits"}
                  </h2>

                  <p className="mt-2 max-w-[210px] text-xs leading-5 text-[#849384]">
                    {status === "loading"
                      ? "Please respond to the browser permission prompt."
                      : "Your live camera view will appear here."}
                  </p>

                </div>
              )}

              {/* SCANNING OVERLAY */}

              {status === "scanning" && (
                <>
                  <div className="pointer-events-none absolute inset-[12%] rounded-full border border-white/70" />

                  <div className="pointer-events-none absolute inset-x-[25%] top-[14%] bottom-[14%] rounded-[48%] border border-white/70" />

                  <div className="pointer-events-none absolute inset-x-[12%] top-1/2 h-[2px] animate-bounce bg-[#8EC49A] shadow-[0_0_12px_3px_rgba(102,166,115,0.5)]" />

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#496D50] shadow-sm">
                    Camera active
                  </div>
                </>
              )}

            </div>
          </div>

          {/* SCANNING STATUS AND RESULTS */}

          <div className="mt-8 w-full max-w-md text-center">

            {status === "scanning" ? (
              <>

                <div className="inline-flex items-center gap-3 rounded-full border border-[#DDE8D9] bg-white/80 px-5 py-3 shadow-sm">

                  <span className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878] [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878] [animation-delay:300ms]" />
                  </span>

                  <span className="text-sm font-medium text-[#53745A]">
                    {analysisLoading
                      ? "Analysing facial expression..."
                      : "Scanning automatically"}
                  </span>

                </div>

                {/* ANALYSIS ERROR */}

                {analysisError && (
                  <p
                    className="mt-3 text-sm text-red-600"
                    role="alert"
                  >
                    {analysisError}
                  </p>
                )}

                {/* PREDICTION RESULT */}

                {prediction && (
                  <div className="mt-5 rounded-2xl border border-[#DDE8D9] bg-white p-5 shadow-sm">

                    {prediction.faces_detected === 0 ? (
                      <p className="text-sm text-[#788B7A]">
                        No face detected. Please position your face clearly.
                      </p>
                    ) : (
                      <>
                        <h3 className="font-semibold text-[#355440]">
                          Facial expression detected
                        </h3>

                        {prediction.predictions?.map((item, index) => (
                          <div
                            key={item.face_number ?? index}
                            className="mt-3 rounded-xl bg-[#F1F6ED] p-4"
                          >

                            <p className="text-sm text-[#788B7A]">
                              Face {item.face_number ?? index + 1}
                            </p>

                            <p className="mt-1 text-2xl font-semibold text-[#55785C]">
                              {item.emotion}
                            </p>

                            <p className="mt-1 text-xs text-[#819081]">
                              Model confidence:{" "}
                              {Number(item.confidence).toFixed(2)}%
                            </p>

                          </div>
                        ))}
                      </>
                    )}

                    <p className="mt-3 text-xs leading-5 text-[#819081]">
                      This is an estimated facial expression, not a definite
                      measure of how you feel. You can confirm or correct it.
                    </p>

                  </div>
                )}

              </>
            ) : (
              <p className="text-sm text-[#829282]">
                Start whenever you're ready.
              </p>
            )}

          </div>

          {/* CAMERA ERROR */}

          {error && (
            <div
              role="alert"
              className="mt-5 max-w-lg rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          {/* CAMERA BUTTON */}

          <div className="mt-6 w-full max-w-sm">

            {status !== "scanning" ? (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setShowPermissionModal(true);
                }}
                disabled={status === "loading"}
                className="w-full rounded-full bg-[#66886C] px-6 py-4 font-semibold text-white shadow-[0_6px_18px_rgba(83,121,88,0.18)] transition hover:bg-[#55785C] focus:outline-none focus:ring-2 focus:ring-[#91B396] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading"
                  ? "Opening camera..."
                  : status === "error"
                  ? "Try again"
                  : "Enable camera"}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCamera}
                className="w-full rounded-full border border-[#D7E4D4] bg-white px-6 py-4 font-semibold text-[#59765E] transition hover:bg-[#EDF4E9] focus:outline-none focus:ring-2 focus:ring-[#91B396]"
              >
                Turn off camera
              </button>
            )}

          </div>

        </section>

        {/* PRIVACY INFORMATION */}

        <footer className="mt-9 w-full max-w-xl rounded-2xl border border-[#E2EBDD] bg-white/75 p-4 sm:p-5">

          <div className="flex items-start gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2E6] text-lg">
              🔒
            </div>

            <div>

              <h3 className="text-sm font-semibold text-[#4B6850]">
                Your comfort and privacy matter
              </h3>

              <p className="mt-1 text-xs leading-6 text-[#819081]">
                Your camera stays off until you enable it. While scanning is
                active, MoodMate captures a frame approximately every 2 seconds
                and sends it to your local Python backend for facial-expression
                analysis. Continuous video is not uploaded.
              </p>

            </div>

          </div>

        </footer>

      </div>

      {/* CAMERA PERMISSION MODAL */}

      {showPermissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="permission-title"
            className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl"
          >

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2E6] text-3xl">
              📷
            </div>

            <h2
              id="permission-title"
              className="text-xl font-semibold text-[#355440]"
            >
              Allow camera permission
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#819081]">
              MoodMate needs camera access to scan facial expressions. When
              you allow access, your live preview starts and selected camera
              frames are sent to your local backend for analysis. You can stop
              scanning at any time.
            </p>

            <button
              type="button"
              onClick={() => {
                setShowPermissionModal(false);
                startCamera();
              }}
              className="mt-6 w-full rounded-full bg-[#66886C] px-6 py-4 font-semibold text-white transition hover:bg-[#55785C]"
            >
              Allow camera access
            </button>

            <button
              type="button"
              onClick={() => setShowPermissionModal(false)}
              className="mt-3 w-full rounded-full px-6 py-3 text-sm font-medium text-[#829282] transition hover:bg-[#F4F7F1]"
            >
              Not now
            </button>

          </div>

        </div>
      )}

    </main>
  );
}