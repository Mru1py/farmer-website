import json
from functools import lru_cache
from pathlib import Path

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from sklearn.ensemble import RandomForestClassifier

from leaf import router

BASE = Path(__file__).parent
app = FastAPI()
app.include_router(router)


class Soil(BaseModel):
    # soil test values are optional, weather is compulsory
    N: float | None = Field(None, ge=0, le=200)
    P: float | None = Field(None, ge=0, le=200)
    K: float | None = Field(None, ge=0, le=250)
    ph: float | None = Field(None, ge=0, le=14)
    temperature: float = Field(ge=0, le=55)
    humidity: float = Field(ge=0, le=100)
    rainfall: float = Field(ge=0, le=500)


@lru_cache
def load_data():
    return pd.read_csv(BASE / "ml" / "Crop_recommendation.csv")


@lru_cache
def model_for(features):
    """A model that uses only the values the farmer entered."""
    df = load_data()
    return RandomForestClassifier(n_estimators=100, random_state=42).fit(df[list(features)], df["label"])


@app.post("/api/recommend")
def recommend(soil: Soil):
    if not (BASE / "ml" / "Crop_recommendation.csv").exists():
        raise HTTPException(503, "Put Crop_recommendation.csv in the ml folder.")
    given = {k: v for k, v in soil.model_dump().items() if v is not None}
    model = model_for(tuple(given))
    probs = model.predict_proba(pd.DataFrame([given]))[0]
    df = load_data()
    results = []
    for i in probs.argsort()[::-1][:3]:
        if probs[i] == 0:
            continue
        crop = str(model.classes_[i])
        rows = df[df["label"] == crop]
        compare = []
        for key, name in [("N", "Nitrogen (N)"), ("P", "Phosphorus (P)"), ("K", "Potassium (K)"), ("ph", "Soil pH")]:
            if key in given:
                low, high = rows[key].quantile([0.25, 0.75])
                level = ("lower than typical" if given[key] < low
                         else "higher than typical" if given[key] > high else "about typical")
                compare.append([name, level])
        results.append({"crop": crop, "score": round(float(probs[i]) * 100), "soil": compare})
    return results


@app.get("/api/schemes")
def schemes():
    return json.loads((BASE / "data" / "schemes.json").read_text(encoding="utf-8"))


app.mount("/", StaticFiles(directory=BASE / "static", html=True))
