import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5001";

export default function Camera() {
  const webcamRef = useRef(null);
  const [result, setResult] = useState(null);
  const [active, setActive] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [animateImages, setAnimateImages] = useState(false);

  // ✅ Start camera & cleanup safely
  useEffect(() => {
    setActive(true);

    return () => {
      try {
        const video = webcamRef.current?.video;
        if (video?.srcObject) {
          video.srcObject.getTracks().forEach((track) => track.stop());
        }
      } catch (err) {
        console.log("Camera cleanup error:", err);
      }
    };
  }, []);

  // 🔊 Voice output (prevent overlap)
  const speak = (message) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // 🔥 important
    const utter = new SpeechSynthesisUtterance(message);
    utter.lang = "en-US";
    utter.pitch = 1;
    utter.rate = 1;
    window.speechSynthesis.speak(utter);
  };

  // 📸 Capture and detect
  const captureAndDetect = async () => {
    if (!webcamRef.current) return;

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      alert("Camera did not capture an image. Try again.");
      return;
    }

    setDetecting(true);

    try {
      const res = await axios.post(`${API}/api/detect`, { image: imageSrc });
      setResult(res.data);

      const emp = res.data?.employee;
      const isMatched =
        res.data?.match === true || (emp && Object.keys(emp).length > 0);

      let voiceMsg = "";

      if (isMatched) {
        voiceMsg += `Employee detected. Name: ${emp?.name}. `;
        if (res.data?.missing?.length > 0) {
          voiceMsg += `Missing safety equipment: ${res.data.missing.join(
            ", "
          )}.`;
        } else {
          voiceMsg += "All safety equipment is properly worn.";
        }
      } else {
        voiceMsg +=
          "You are not our employee. Please move to the safety area immediately.";
      }

      speak(voiceMsg);
      setTimeout(() => setAnimateImages(true), 300);
    } catch (err) {
      console.error("Detection error:", err);
      alert("Detection failed. Check console.");
    } finally {
      setDetecting(false);
    }
  };

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 min-h-screen overflow-auto">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 animate-pulse">
        Live CCTV Safety Detection
      </h2>

      {/* Camera View */}
      <div
        className={`relative border-4 border-purple-400 rounded-2xl shadow-xl overflow-hidden mb-6 w-[850px] h-[500px] ${
          result ? "blur-sm brightness-75" : ""
        }`}
      >
        {active ? (
          <>
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full h-full object-cover"
              audio={false}
            />
            {!result && !detecting && (
              <div className="absolute inset-0 bg-purple-200 bg-opacity-40 flex items-center justify-center">
                <span className="text-purple-700 font-bold text-xl">
                  Waiting for detection...
                </span>
              </div>
            )}
            {detecting && (
              <div className="absolute inset-0 bg-purple-500 bg-opacity-30 flex items-center justify-center">
                <span className="text-white font-bold text-xl animate-pulse">
                  Detecting...
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-600">
            Camera Off
          </div>
        )}
      </div>

      {/* Detect Button */}
      <button
        onClick={captureAndDetect}
        disabled={detecting}
        className={`px-6 py-3 rounded-xl text-white mb-6 transition ${
          detecting
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700"
        }`}
      >
        {detecting ? "Detecting..." : "Detect"}
      </button>

      {/* Result Modal */}
      {result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 backdrop-blur-md bg-black bg-opacity-50"></div>

          <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-[90%] max-w-4xl text-center animate-scaleIn">
            <h3
              className={`text-2xl font-bold mb-4 ${
                result.match ? "text-green-600" : "text-red-600 animate-blink"
              }`}
            >
              {result.match
                ? "✅ Employee Verified"
                : "🚨 Unauthorized Person Detected"}
            </h3>

            <div className="flex flex-col md:flex-row justify-center gap-14 mt-8">
              <div>
                <h4 className="font-semibold mb-2">Detected Image</h4>
                {result.detectedImage && (
                  <img
                    src={result.detectedImage}
                    className="w-72 h-72 rounded-2xl object-cover shadow-2xl"
                  />
                )}
              </div>

              <div>
                <h4 className="font-semibold mb-2">Employee</h4>
                {result.match ? (
                  <img
                    src={`${API}/uploads/${result.employee.picture}`}
                    className="w-72 h-72 rounded-2xl object-cover shadow-2xl"
                  />
                ) : (
                  <div className="w-72 h-72 flex items-center justify-center bg-gray-200 text-red-500 font-bold rounded-2xl">
                    Not an Employee
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => {
                setAnimateImages(false);
                setResult(null);
              }}
              className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
