import { useState } from "react";
import Canvas from "./Canvas";

export default function App() {
  const [prediction, setPrediction] = useState("");

  const handlePrediction = async (file) => {
  try {
    // Convert the file (Blob) → base64
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const imageData = reader.result;

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: imageData }),
      });

      const data = await res.json();

      if (data.prediction !== undefined) {
        setPrediction(`Predicted Digit: ${data.prediction}`);
      } else {
        setPrediction(`Error: ${data.error || "Unknown issue"}`);
      }
    };
  } catch (err) {
    console.error("Error:", err);
    setPrediction("Error connecting to backend ❌");
  }
};

    
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl font-bold mb-6">✍️ Draw a Digit</h1>
      <Canvas onSubmit={handlePrediction} />
      {prediction && (
        <p className="mt-6 text-xl font-semibold text-pink-400">{prediction}</p>
      )}
    </div>
  );
}
