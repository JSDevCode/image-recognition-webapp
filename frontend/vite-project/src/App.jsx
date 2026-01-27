// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import { useState } from "react";
import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

function App() {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState({ backend: null, frontend: null });

  // TEST A: Skicka till Backend
  const analyzeBackend = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const start = Date.now();
    const res = await fetch("http://localhost:3000/analyze/classify", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    //// Backend loggen
    console.log("Backend answer: ", data);
    console.log("Backend total time (Roundtrip):", Date.now() - start);
    setResults((prev) => ({
      ...prev,
      backend: { ...data, roundtripTime: Date.now() - start },
    }));
  };

  // TEST B: Analysera lokalt (TensorFlow.js)
  const analyzeFrontend = async () => {
    const imgElement = document.getElementById("preview-img");
    const start = Date.now();

    const model = await mobilenet.load();
    const predictions = await model.classify(imgElement);
    ///// Frontend loggen
    console.log("Frontend answer: ", predictions);
    console.log("Frontend time (ms):", Date.now() - start);

    setResults((prev) => ({
      ...prev,
      frontend: { predictions, time: Date.now() - start },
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
