import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

df = pd.read_csv("Crop_recommendation.csv")
print("Rows:", len(df))
print(df["label"].value_counts())

X_train, X_test, y_train, y_test = train_test_split(
    df[FEATURES], df["label"], test_size=0.2,
    stratify=df["label"], random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
print("Test accuracy:", accuracy_score(y_test, model.predict(X_test)))

joblib.dump(model, "../models/crop_model.pkl")
print("Saved crop_model.pkl")