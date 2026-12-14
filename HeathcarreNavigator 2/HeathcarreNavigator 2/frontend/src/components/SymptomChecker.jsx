import React, { useEffect, useState } from "react";
import { fetchSymptoms, predictDisease } from "../api";

export default function SymptomChecker() {
  const [allSymptoms, setAllSymptoms] = useState([]);
  const [selected, setSelected] = useState([]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [unknown, setUnknown] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSymptoms()
      .then(setAllSymptoms)
      .catch(() => setError("Failed to load symptoms"));
  }, []);

  const addSymptom = () => {
    const clean = input.trim().toLowerCase().replace(/\s+/g, "_").replace(/-+/g, "_");
    if (!clean) return;
    if (!selected.includes(clean)) setSelected([...selected, clean]);
    setInput("");
  };

  const removeSymptom = (s) => {
    setSelected(selected.filter((x) => x !== s));
  };

  const onPredict = async () => {
    setError(null);
    setResult(null);
    setUnknown([]);

    const data = await predictDisease(selected);
    if (data.error) {
      setError(data.error);
      return;
    }
    setResult(data.prediction || null);
    setUnknown(data.unknown_symptoms || []);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h2>Symptom Checker</h2>

      <div>
        <label>Add symptom</label>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <input
            placeholder="e.g. skin rash"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            list="symptom-list"
          />
          <button onClick={addSymptom}>Add</button>
        </div>

        <datalist id="symptom-list">
          {allSymptoms.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>

        {selected.length > 0 && (
          <div>
            <h4>Selected:</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {selected.map((s) => (
                <span
                  key={s}
                  style={{ padding: "0.25rem 0.5rem", background: "#eee", borderRadius: "5px" }}
                >
                  {s}{" "}
                  <button onClick={() => removeSymptom(s)} style={{ color: "red" }}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <button onClick={onPredict} disabled={selected.length === 0} style={{ marginTop: "1rem" }}>
        Predict Disease
      </button>

      {error && <div style={{ color: "red", marginTop: "1rem" }}>{error}</div>}

      {result && (
        <div style={{ marginTop: "1rem", padding: "1rem", background: "#f9f9f9" }}>
          <h3>Predicted Disease: {result}</h3>
          {unknown.length > 0 && <p>Ignored unknown: {unknown.join(", ")}</p>}
        </div>
      )}
    </div>
  );
}
