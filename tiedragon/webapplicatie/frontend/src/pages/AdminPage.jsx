import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPage.css";

export default function AdminPage() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [stream, setStream] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [annotator, setAnnotator] = useState("");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/home");
    } else {
      setupCamera();
    }
  }, [navigate]);

  const setupCamera = async () => {
    try {
      const userStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = userStream;
      }
      setStream(userStream);
    } catch (err) {
      console.error("Camera access geweigerd of niet beschikbaar:", err);
    }
  };

  const startRecording = () => {
    if (!stream) return;

    const mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    mediaRecorderRef.current = mediaRecorder;
    mediaRecorderRef.current.chunks = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        mediaRecorderRef.current.chunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(mediaRecorderRef.current.chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setPreviewURL(url);
    };

    mediaRecorder.start();
    setRecording(true);
    setPreviewURL(null);
    console.log("Opname gestart");
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      console.log("Opname gestopt");
    }
  };

  const handleUpload = async () => {
    if (!mediaRecorderRef.current?.chunks.length) return;
    if (!annotator || !label) {
      alert("Vul annotator en label in om te kunnen uploaden.");
      return;
    }

    setUploading(true);
    const blob = new Blob(mediaRecorderRef.current.chunks, { type: "video/webm" });
    const formData = new FormData();
    formData.append("video", blob, "recording.webm");
    formData.append("annotator", annotator);
    formData.append("label", label);

    try {
      console.log("Uploaden naar backend...");
      const res = await fetch("http://localhost:5188/api/video/upload-single-video", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        console.log("Upload geslaagd!");
        alert("Video succesvol geüpload!");
        setPreviewURL(null);
        mediaRecorderRef.current.chunks = [];
        setAnnotator("");
        setLabel("");
      } else {
        console.error("Upload mislukt:", res.statusText);
        alert("Upload mislukt");
      }
    } catch (error) {
      console.error("Upload fout:", error);
      alert("Er is een fout opgetreden tijdens upload");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Adminpagina – Video Annotatie</h1>

      <div className="main-content">
        <div className="video-section">
          {!previewURL && (
            <video ref={videoRef} autoPlay playsInline className="camera-preview" />
          )}

          {previewURL && (
            <div>
              <h2>Je opname</h2>
              <video src={previewURL} controls className="camera-preview" />
            </div>
          )}

          <div className="button-group">
            {!recording && !previewURL && (
              <button onClick={startRecording} className="start-button">
                Start opname
              </button>
            )}

            {recording && (
              <button onClick={stopRecording} className="stop-button">
                Stop opname
              </button>
            )}

            {previewURL && !uploading && (
              <button onClick={handleUpload} className="start-button">
                Upload video
              </button>
            )}

            {uploading && <span>Uploading...</span>}
          </div>
        </div>

        <div className="form-section">
          <h2>Annotatiegegevens</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="Annotator"
              value={annotator}
              onChange={(e) => setAnnotator(e.target.value)}
              className="text-input"
            />
            <input
              type="text"
              placeholder="Label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="text-input"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
