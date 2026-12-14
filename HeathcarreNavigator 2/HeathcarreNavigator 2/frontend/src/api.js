export const API_BASE = "http://127.0.0.1:5000";

export async function fetchSymptoms() {
  const res = await fetch(`${API_BASE}/symptoms`);
  if (!res.ok) throw new Error("Failed to load symptoms");
  const data = await res.json();
  return data.symptoms;
}

export async function predictDisease(symptoms) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms }),
  });
  return res.json();
}
