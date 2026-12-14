from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
import pandas as pd

app = Flask(__name__)
CORS(app)

# -----------------------------
# Load trained model + preprocessors
# -----------------------------
BASE_DIR = os.path.dirname(__file__)
MODEL_DIR = os.path.join(BASE_DIR, "models")

MODEL_PATH = os.path.join(MODEL_DIR, "train_model.pkl")
OHE_PATH = os.path.join(MODEL_DIR, "onehot_encoder.pkl")
ENCODER_PATH = os.path.join(MODEL_DIR, "label_encoder.pkl")
SELECTOR_PATH = os.path.join(MODEL_DIR, "feature_selector.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")

# Ensure files exist
for path in [MODEL_PATH, OHE_PATH, ENCODER_PATH, SELECTOR_PATH, SCALER_PATH]:
    if not os.path.exists(path):
        raise FileNotFoundError(f"❌ Required file not found: {path}")

# Load
model = joblib.load(MODEL_PATH)
ohe = joblib.load(OHE_PATH)
label_encoder = joblib.load(ENCODER_PATH)
selector = joblib.load(SELECTOR_PATH)
scaler = joblib.load(SCALER_PATH)

print(f"✅ Model and preprocessors loaded from {MODEL_DIR}")

# -----------------------------
# Routes
# -----------------------------
@app.route("/", methods=["GET"])
def home():
    return "Flask backend is running! Use POST /predict to analyze symptoms."


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        print("📩 Received:", data)

        raw_symptoms = data.get("symptoms", [])
        if not raw_symptoms:
            return jsonify({"error": "No symptoms provided"}), 400

        # 1) Normalize like training
        symptoms = [str(s).strip().lower() for s in raw_symptoms if str(s).strip()]

        
        cols = list(ohe.feature_names_in_)          
        max_symptoms = len(cols)

        row = {}
        unknown = [] 

        for i, col in enumerate(cols):
            val = symptoms[i] if i < len(symptoms) else None

            cats = set(ohe.categories_[i])

            if val is None or val not in cats:
                if val is not None and val not in cats:
                    unknown.append({"column": col, "value": val})
                if "none" in cats:
                    val = "none"
                else:
                    val = ohe.categories_[i][0]

            row[col] = val

        import pandas as pd
        df_input = pd.DataFrame([row], columns=cols)

        X_ohe = ohe.transform(df_input)
        X_sel = selector.transform(X_ohe)
        X_scaled = scaler.transform(X_sel)

        encoded_pred = model.predict(X_scaled)[0]
        prediction = label_encoder.inverse_transform([encoded_pred])[0]

        return jsonify({"prediction": prediction, "unknown_inputs": unknown})

    except Exception as e:
        print("❌ Server error:", str(e))
        return jsonify({"error": f"Server error: {str(e)}"}), 500



# -----------------------------
# Run server
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
