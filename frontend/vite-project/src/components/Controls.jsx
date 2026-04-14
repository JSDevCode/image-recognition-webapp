import "./Controls.css";
export default function Controls({ mode, setMode, runTest }) {
  return (
    <div className="controls">
      <select value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="">Select...</option>
        <option value="backend">Backend</option>
        <option value="frontend">Frontend</option>
      </select>

      <button onClick={runTest}>Run test</button>
    </div>
  );
}
