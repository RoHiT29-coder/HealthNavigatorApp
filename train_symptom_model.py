# train_model.py
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# ==========================
# 1. Load Dataset
# ==========================
data_path = r"C:\Users\rikma\OneDrive\Desktop\HeathcarreNavigator\backend\data\disease_symptom.csv"
df = pd.read_csv(data_path)

print("Original Dataset Shape:", df.shape)

# ==========================
# 2. Data Preprocessing
# ==========================
# Drop missing values
df.dropna(inplace=True)

# Drop duplicate rows
df.drop_duplicates(inplace=True)

print("Dataset Shape After Cleaning:", df.shape)

X = df['Symptoms/Question']   # symptoms in text
y = df['Disease Prediction']  # target disease

# Convert text → TF-IDF features
vectorizer = TfidfVectorizer(stop_words='english', max_features=5000)
X_vec = vectorizer.fit_transform(X)

# ==========================
# 3. Train-Test Split
# ==========================
X_train, X_test, y_train, y_test = train_test_split(
    X_vec, y, test_size=0.2, random_state=42, stratify=y
)

# ==========================
# 4. Train Model
# ==========================
model = LogisticRegression(max_iter=500)
model.fit(X_train, y_train)

# ==========================
# 5. Evaluation
# ==========================
# Training Accuracy
y_train_pred = model.predict(X_train)
train_accuracy = accuracy_score(y_train, y_train_pred)

# Test Accuracy
y_pred = model.predict(X_test)
test_accuracy = accuracy_score(y_test, y_pred)

print(f"\nTraining Accuracy: {train_accuracy * 100:.2f}%")
print(f"Test Accuracy: {test_accuracy * 100:.2f}%")

print("\nClassification Report (Test Data):\n", classification_report(y_test, y_pred))

# Confusion Matrix Heatmap
plt.figure(figsize=(10, 6))
cm = confusion_matrix(y_test, y_pred, labels=model.classes_)
sns.heatmap(cm, annot=False, cmap="Blues",
            xticklabels=model.classes_,
            yticklabels=model.classes_)
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.title("Confusion Matrix")
plt.show()

# ==========================
# 6. Save Model & Vectorizer
# ==========================
model_save_path = r"C:\Users\rikma\OneDrive\Desktop\HeathcarreNavigator\backend\models\disease_prediction_model.pkl"
vectorizer_save_path = r"C:\Users\rikma\OneDrive\Desktop\HeathcarreNavigator\backend\models\tfidf_vectorizer.pkl"

joblib.dump(model, model_save_path)
joblib.dump(vectorizer, vectorizer_save_path)

print(f" Model saved at {model_save_path}")
print(f" Vectorizer saved at {vectorizer_save_path}")
