import React from "react";
import SymptomChecker from "../components/SymptomChecker";

export default function SymptomCheckerPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">AI Symptom Checker</h1>
      <SymptomChecker />
    </div>
  );
}
