import { useState } from "react";
import { handleBackendTest } from "./api";
import { handleFrontendTest } from "./inference";

import ImagePreview from "./components/ImagePreview";
import Controls from "./components/Controls";
import Results from "./components/Results";
import Header from "./components/Header";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [results, setResults] = useState({ backend: null, frontend: null });
  const [mode, setMode] = useState("");

  const runTest = () => {
    if (mode === "backend") {
      handleBackendTest(image, setResults);
    } else {
      handleFrontendTest(setResults);
    }
  };

  return (
    <div className="app">
      <Header />
      <h2>Welcome to the inference benchmarking app</h2>
      <p className="description">
        This tool compares two implementations: client-side vs. server-side
        AI-based image recognition. The round trip time results will be
        displayed below after choosing an image and selecting an implementation.
      </p>
      <input
        type="file"
        id="file-upload"
        style={{ display: "none" }}
        onChange={(e) => {
          setImage(e.target.files[0]);
          setResults({ backend: null, frontend: null });
          setMode("");
        }}
      />
      <label htmlFor="file-upload" className="upload-btn">
        Select image
      </label>
      {image && (
        <>
          <ImagePreview image={image} />
          <Controls mode={mode} setMode={setMode} runTest={runTest} />
        </>
      )}
      <Results results={results} />
      <Footer />
    </div>
  );
}

export default App;
