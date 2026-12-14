import pandas as pd
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt
from collections import Counter

from sklearn.preprocessing import OneHotEncoder, LabelEncoder, StandardScaler
from sklearn.decomposition import PCA
from sklearn.feature_selection import VarianceThreshold
from sklearn.model_selection import train_test_split, cross_val_score, ParameterGrid
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, ConfusionMatrixDisplay
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
import xgboost as xgb


df = pd.read_csv(r"C:\Users\rikma\OneDrive\Desktop\HeathcarreNavigator 2\HeathcarreNavigator 2\backend\data\dataset.csv")

df = df.loc[:, df.isnull().mean() < 0.5]

for col in df.columns:
    df[col] = df[col].fillna(df[col].mode()[0])
    df[col] = df[col].astype(str).str.strip().str.lower()


X_raw = df.drop("Disease", axis=1)
y_raw = df["Disease"]

ohe = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
X = ohe.fit_transform(X_raw)

label_encoder = LabelEncoder()
y = label_encoder.fit_transform(y_raw)


symptoms = []
for col in df.columns[1:]:
    symptoms.extend(df[col].dropna().tolist())

symptom_counts = Counter(symptoms)
print(symptom_counts.most_common(20))
print("Number of unique diseases:", df["Disease"].nunique())
print(df["Disease"].value_counts().head(10))

# Heatmap
plt.figure(figsize=(12,6))
symptom_disease = pd.crosstab(df["Disease"], df["Symptom_1"])
sns.heatmap(symptom_disease, cmap="Blues", cbar=False)
plt.title("Symptom vs Disease Heatmap")
#plt.show()

# Bar Plot
df["Disease"].value_counts().plot(kind="bar", figsize=(15,5))
plt.title("Disease Distribution")
plt.ylabel("Count")
plt.xticks(rotation=90)
#plt.show()

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X)
plt.figure(figsize=(10,6))
plt.scatter(X_pca[:,0], X_pca[:,1], c=y, cmap="tab20", alpha=0.7)
plt.colorbar()
plt.title("PCA Visualization")
#plt.show()

selector = VarianceThreshold(threshold=0.01)
X_reduced = selector.fit_transform(X)
print("Before:", X.shape, "After:", X_reduced.shape)

X_train, X_test, y_train, y_test = train_test_split(
    X_reduced, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)


models = {
    "Logistic Regression": LogisticRegression(max_iter=2000, random_state=42),
    "Random Forest": RandomForestClassifier(n_estimators=200, random_state=42),
    "SVM": SVC(kernel="rbf", probability=True, random_state=42),
    "XGBoost": xgb.XGBClassifier(
        n_estimators=300,
        learning_rate=0.1,
        max_depth=6,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        eval_metric="mlogloss"
    )
}


results = []

for name, model in models.items():
    print(f"\n Training {name}...")
    model.fit(X_train, y_train)

    y_train_pred = model.predict(X_train)
    y_test_pred = model.predict(X_test)

    train_acc = accuracy_score(y_train, y_train_pred)
    test_acc = accuracy_score(y_test, y_test_pred)

    print(f" {name} Training Accuracy: {train_acc:.4f}")
    print(f" {name} Testing Accuracy : {test_acc:.4f}")
    print(classification_report(y_test, y_test_pred, zero_division=0))

    results.append((name, train_acc, test_acc))

    if name == "Random Forest":
        cm = confusion_matrix(y_test, y_test_pred)
        plt.figure(figsize=(12, 8))
        sns.heatmap(cm, cmap="Blues")
        plt.title("Confusion Matrix - Random Forest")
        plt.xlabel("Predicted")
        plt.ylabel("True")
        plt.show()

print("\n Accuracy Summary:")
print(f"{'Model':<20}{'Train Acc':<15}{'Test Acc':<15}")
for name, train_acc, test_acc in results:
    print(f"{name:<20}{train_acc:<15.4f}{test_acc:<15.4f}")


plt.figure(figsize=(8,5))
model_names = [r[0] for r in results]
test_accuracies = [r[2] for r in results]
plt.bar(model_names, test_accuracies, color="skyblue")
plt.ylabel("Test Accuracy")
plt.title("Model Comparison")
plt.xticks(rotation=45)
#plt.show()


print("\n Cross-Validation Results:")
for name in ["SVM", "XGBoost"]:
    scores = cross_val_score(models[name], X_reduced, y, cv=5, scoring="accuracy")
    print(f"{name} CV Accuracy: {scores.mean():.4f} ± {scores.std():.4f}")

ConfusionMatrixDisplay.from_estimator(models["SVM"], X_test, y_test, cmap="Blues")
plt.title("Confusion Matrix - SVM")
#plt.show()

param_grid = {
    "lr": [1e-4, 1e-3, 1e-2],
    "batch_size": [32, 64, 128],
    "dropout": [0.3, 0.5],
}
for params in ParameterGrid(param_grid):
    print("Grid Search Params:", params)

for i in range(10):
    lr = 10**np.random.uniform(-4, -2)
    batch_size = np.random.choice([32, 64, 128])
    dropout = np.random.choice([0.2, 0.3, 0.5])
    print(f"Trial {i+1}: lr={lr:.5f}, batch={batch_size}, dropout={dropout}")

import os
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

BACKEND_DIR = os.path.dirname(BASE_DIR)

MODEL_DIR = os.path.join(BACKEND_DIR, "models")
os.makedirs(MODEL_DIR, exist_ok=True)

joblib.dump(models["Random Forest"], os.path.join(MODEL_DIR, "train_model.pkl"))

joblib.dump(ohe, os.path.join(MODEL_DIR, "onehot_encoder.pkl"))
joblib.dump(label_encoder, os.path.join(MODEL_DIR, "label_encoder.pkl"))
joblib.dump(selector, os.path.join(MODEL_DIR, "feature_selector.pkl"))
joblib.dump(scaler, os.path.join(MODEL_DIR, "scaler.pkl"))

print(f" Model and preprocessors saved in {MODEL_DIR}")



