import "./Results.css";

export default function Results({ results }) {
  if (!results.backend && !results.frontend) return null;

  const renderPredictions = (preds) =>
    preds?.map((p, i) => (
      <div key={i} className="prediction">
        <span>
          {p.className} {(p.probability * 100).toFixed(1)}%
        </span>
      </div>
    ));

  return (
    <div className="results">
      <h3>Backend</h3>
      {results.backend && (
        <>
          {results.backend?.predictions &&
            renderPredictions(results.backend.predictions)}
          <p>Processing: {results.backend.processingTimeMs.toFixed(0)} ms</p>
          <p>Roundtrip: {results.backend.roundtripTime.toFixed(0)} ms</p>
        </>
      )}

      <h3>Frontend</h3>
      {results.frontend?.predictions &&
        renderPredictions(results.frontend.predictions)}
      {results.frontend && <p>Time: {results.frontend.time.toFixed(0)} ms</p>}
    </div>
  );
}
