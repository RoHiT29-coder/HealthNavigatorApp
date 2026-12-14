import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score, accuracy_score, confusion_matrix, classification_report

# ==========================
# 1. Load Dataset
# ==========================
data_path = r"C:\Users\rikma\OneDrive\Desktop\HeathcarreNavigator\backend\data\doctor_dataset.csv"
df = pd.read_csv(data_path)

print("Original Dataset Shape:", df.shape)
print(df.head())

# ==========================
# 2. Clean & Prepare Data
# ==========================
df = df.fillna("")

# Input features = all columns except Doctor & Hospital
X = df.drop(columns=["Doctor Name", "Attached With"])  # "Attached V" = hospital column in your dataset
y = df["Attached With"]  # hospital is the target

# Convert categorical columns into numeric (One-hot encoding)
X = pd.get_dummies(X)

print("Features Shape:", X.shape)
print("Target Classes (Hospitals):", y.unique())

# ==========================
# 3. Train-Test Split
# ==========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)


# ==========================
# 4. Train Random Forest
# ==========================
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
    class_weight="balanced",
    max_depth=10,        # limit depth of trees
    min_samples_split=5, # require min 5 samples before split
    min_samples_leaf=4   # require min 4 samples in leaf
)
model.fit(X_train, y_train)

# ==========================
# 5. Evaluation
# ==========================
y_train_pred = model.predict(X_train)
y_pred = model.predict(X_test)

train_acc = accuracy_score(y_train, y_train_pred)
test_acc = accuracy_score(y_test, y_pred)

print(f"\nTraining Accuracy: {train_acc * 100:.2f}%")
print(f"Testing Accuracy: {test_acc * 100:.2f}%")

print("\nClassification Report (Test Data):\n", classification_report(y_test, y_pred))

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred, labels=model.classes_)
plt.figure(figsize=(12, 8))
sns.heatmap(cm, annot=False, fmt="d", cmap="Blues",
            xticklabels=model.classes_,
            yticklabels=model.classes_)
plt.title("Confusion Matrix - Hospital Prediction")
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.show()

# ==========================
# 6. Save Model
# ==========================
model_dir = os.path.join("..", "models")
os.makedirs(model_dir, exist_ok=True)

model_path = os.path.join(model_dir, "hospital_prediction_model.pkl")
joblib.dump(model, model_path)

print(f" Model saved at: {os.path.abspath(model_path)}")
