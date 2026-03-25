import { useState } from "react";
import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

let model = null;

function App() {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState({ backend: null, frontend: null });

  // Test A: Skicka till Backend
  const analyzeBackend = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const start = performance.now();
    const res = await fetch("http://localhost:3000/analyze/classify", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();

    const roundtripTime = performance.now() - start;

    // Backend loggen
    console.log("Backend answer: ", data);
    console.log("Backend total time (Roundtrip):", roundtripTime.toFixed(2));

    setResults((prev) => ({
      ...prev,
      backend: { ...data, roundtripTime },
    }));
  };

  // Test B: Analysera lokalt (TensorFlow.js)
  const analyzeFrontend = async () => {
    const imgElement = document.getElementById("preview-img");
    const start = performance.now(); // Högupplöst tid

    if (!model) {
      console.log("Upload model for the first time...");
      model = await mobilenet.load();
    }

    const predictions = await model.classify(imgElement);

    const time = performance.now() - start;

    // Frontend loggen
    console.log("Frontend answer: ", predictions);
    console.log("Frontend time (ms):", time.toFixed(2));

    setResults((prev) => ({
      ...prev,
      frontend: { predictions, time },
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Test</h1>
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      {image && (
        <div>
          <img
            id="preview-img"
            src={URL.createObjectURL(image)}
            width="300"
            alt="preview"
          />
          <br />
          <button onClick={analyzeBackend}>Test Backend (Node/TF)</button>
          <button onClick={analyzeFrontend}>Test Frontend (TF.js)</button>
        </div>
      )}

      {/* Här visas resultaten och tiderna för analys */}
    </div>
  );
}

export default App;
