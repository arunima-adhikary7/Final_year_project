
import { useEffect, useRef, useState } from "react";

export default function CameraAccess() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  const startCamera = async () => {
    setError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera access requires localhost or a secure HTTPS connection.");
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

      setStatus("scanning");
    } catch (err) {
      console.error("Camera error:", err);

      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setError("Camera permission was denied. Please allow camera access using the camera icon or Chrome site settings, then try again.");
      } else if (err.name === "NotFoundError") {
        setError("No camera was found on your device.");
      } else {
        setError("Unable to open the camera. Please try again.");
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setStatus("error");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) videoRef.current.srcObject = null;

    setStatus("idle");
    setError("");
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F7F9F3] px-4 py-6 text-[#355440] sm:px-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E4EEDF]/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#DDEBDD]/70 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col items-center">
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

        <header className="mt-8 max-w-2xl text-center sm:mt-10">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3EEDF] text-2xl">
            🌿
          </div>

          <p className="text-xs font-semibold tracking-[0.25em] text-[#79947A]">
            YOUR PERSONAL AI COMPANION
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#355440] sm:text-5xl">
            {status === "scanning" ? "Let's focus on you." : "Let's check in with you."}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#788B7A] sm:text-base">
            {status === "scanning"
              ? "Take a comfortable moment for yourself."
              : "When you're ready, enable your camera to begin."}
          </p>
        </header>

        <section className="mt-8 flex w-full flex-1 flex-col items-center sm:mt-10">
          <div className="relative flex w-full max-w-[340px] items-center justify-center sm:max-w-[390px]">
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

          <div className="mt-8 text-center">
            {status === "scanning" ? (
              <>
                <div className="inline-flex items-center gap-3 rounded-full border border-[#DDE8D9] bg-white/80 px-5 py-3 shadow-sm">
                  <span className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878] [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#719878] [animation-delay:300ms]" />
                  </span>

                  <span className="text-sm font-medium text-[#53745A]">
                    Camera is ready
                  </span>
                </div>

                <p className="mt-3 text-xs text-[#8A998A]">
                  Facial-expression recognition is not connected yet.
                </p>
              </>
            ) : (
              <p className="text-sm text-[#829282]">
                Start whenever you're ready.
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 max-w-lg rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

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
                Your camera stays off until you enable it. This page displays
                the video locally and does not record or upload it. AI emotion
                recognition has not been connected yet.
              </p>
            </div>
          </div>
        </footer>
      </div>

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

            <h2 id="permission-title" className="text-xl font-semibold text-[#355440]">
              Allow camera permission
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#819081]">
              MoodMate needs access to your camera to display your live face
              preview. Your camera will only turn on after you grant permission.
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
