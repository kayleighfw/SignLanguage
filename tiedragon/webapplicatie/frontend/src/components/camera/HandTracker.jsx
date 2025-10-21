import { useRef, useEffect, useState } from "react";
import { Holistic } from "@mediapipe/holistic";
import { Camera } from "@mediapipe/camera_utils";

async function recognizeHand(landmarksDto) {
  try {
    const response = await fetch("http://localhost:5188/api/hand/recognize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(landmarksDto),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.gestures;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export default function HandTracker() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cameraRef = useRef(null);
  const lastCallTimeRef = useRef(0);
  const [currentGesture, setCurrentGesture] = useState(null);

  useEffect(() => {
    const holisticInstance = new Holistic({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/holistic/${file}`,
    });

    holisticInstance.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });

    holisticInstance.onResults(async (results) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const leftHand = results.leftHandLandmarks || [];
      const rightHand = results.rightHandLandmarks || [];
      const pose = results.poseLandmarks || [];

      // Helper om x-coordinaat om te draaien
      const flipX = (x) => canvas.width - x * canvas.width;

      // Pose in blauw
      pose.forEach((l) => {
        ctx.beginPath();
        ctx.arc(flipX(l.x), l.y * canvas.height, 5, 0, 2 * Math.PI);
        ctx.fillStyle = "blue";
        ctx.fill();
      });

      // Linkerhand in rood
      leftHand.forEach((l) => {
        ctx.beginPath();
        ctx.arc(flipX(l.x), l.y * canvas.height, 5, 0, 2 * Math.PI);
        ctx.fillStyle = "red";
        ctx.fill();
      });

      // Rechterhand in groen
      rightHand.forEach((l) => {
        ctx.beginPath();
        ctx.arc(flipX(l.x), l.y * canvas.height, 5, 0, 2 * Math.PI);
        ctx.fillStyle = "green";
        ctx.fill();
      });

      // Verstuur max elke 300ms
      const now = Date.now();
      if (now - lastCallTimeRef.current > 300) {
        lastCallTimeRef.current = now;
        const landmarksDto = {
          SessionId: "local_session",
          Hands: [
            {
              Handedness: "Left",
              Landmarks: leftHand.map((l) => ({ X: l.x, Y: l.y, Z: l.z })),
            },
            {
              Handedness: "Right",
              Landmarks: rightHand.map((l) => ({ X: l.x, Y: l.y, Z: l.z })),
            },
          ],
        };
        const gestures = await recognizeHand(landmarksDto);
        if (gestures && gestures.length > 0) setCurrentGesture(gestures[0]);
      }
    });

    async function startCamera() {
      if (cameraRef.current) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        cameraRef.current = new Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current.readyState >= 2) {
              await holisticInstance.send({ image: videoRef.current });
            }
          },
          width: 640,
          height: 480,
        });

        cameraRef.current.start();
      } catch (err) {
        console.error("Kan de camera niet openen:", err);
      }
    }

    startCamera();

    return () => {
      if (cameraRef.current) cameraRef.current.stop();
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <video
        ref={videoRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "10px",
          objectFit: "cover",
          transform: "scaleX(-1)",
        }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          borderRadius: "10px",
          transform: "scaleX(-1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          padding: "5px 10px",
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "white",
          fontSize: "18px",
          borderRadius: "5px",
        }}
      >
        {currentGesture ? `Detected Gesture: ${currentGesture}` : "No gesture detected"}
      </div>
    </div>
  );
}
