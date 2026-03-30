import { useState } from "react";
import { handleBackendTest } from "./api";
import { handleFrontendTest } from "./inference";

function App() {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState({ backend: null, frontend: null });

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
          <button onClick={() => handleBackendTest(image, setResults)}>
            Test Backend (Node/TF)
          </button>
          <button onClick={() => handleFrontendTest(setResults)}>
            Test Frontend (TF.js)
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
