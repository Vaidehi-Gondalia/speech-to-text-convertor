import { useRef, useState } from "react";
import { convertSpeech } from "../services/speechApi";
import "./Recorder.css";

export default function Recorder() {
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    audioChunksRef.current = [];

    mediaRecorderRef.current.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = async () => {
    setRecording(false);
    setLoading(true);

    mediaRecorderRef.current.stop();

    mediaRecorderRef.current.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });

      const response = await convertSpeech(audioBlob);
      setText(response.text);
      setLoading(false);
    };
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🎙️ Speech to Text</h1>
        <p className="subtitle">
          Click record, speak clearly, and get instant transcription
        </p>

        <button
          className={`record-btn ${recording ? "recording" : ""}`}
          onClick={recording ? stopRecording : startRecording}
        >
          {recording ? "⏹ Stop Recording" : "🎤 Start Recording"}
        </button>

        {loading && <p className="loading">⏳ Converting speech...</p>}

        <textarea
          className="output"
          placeholder="Your transcription will appear here..."
          value={text}
          style={{color:"black"}}
          readOnly
        />
      </div>
    </div>
  );
}
