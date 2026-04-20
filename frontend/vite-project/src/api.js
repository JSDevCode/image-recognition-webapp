
export const handleBackendTest = async (image, setResults) => {
  const start = performance.now();

  const formData = new FormData();
  formData.append("image", image);

  try {

  const res = await fetch("http://localhost:3000/analyze/classify", {
    method: "POST",
    body: formData,
  });
  const data = await res.json();

  const roundtripTime = performance.now() - start;

  console.log("Backend answer: ", data);
  console.log("Backend total time (End-to-end latency):", roundtripTime.toFixed(2));

  setResults((prev) => ({
    ...prev,
    backend: { ...data, roundtripTime },
  }));

  } catch (error) {
  console.error("Network or Server Error:", error);
  }

};
