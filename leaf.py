import base64
import json
import os
import time
import urllib.request
from io import BytesIO
from pathlib import Path

from fastapi import APIRouter, Body, HTTPException

router = APIRouter()
MODEL = Path(__file__).parent / "models" / "leaf_model.pt"

# (status, treatment, water, nutrients)
ADVICE = {
    "healthy": ("Healthy", "No treatment needed. Check the plants again in a few days.",
                "Water when the topsoil feels dry. Avoid waterlogging.",
                "Follow your Soil Health Card. No extra fertiliser is needed for this result."),
    "not_healthy": ("Not healthy", "Remove badly affected leaves and show one to your KVK before spraying.",
                    "Water at the base and keep leaves dry.",
                    "Give balanced fertiliser as per soil test. Avoid extra nitrogen."),
}


PROMPT = """Look at this photo and judge the health of the leaf.
Do not name the plant or the disease. Reply as JSON: {"result": "..."} where the value is one of
"healthy", "not_healthy", "unsure" (too unclear to judge) or "not_leaf" (no plant leaf in the photo)."""


def report(result, source):
    if result == "not_leaf":
        status, treatment, water, nutrients = "Not sure", "No leaf was found. Upload a photo of one leaf.", "", ""
    elif result in ADVICE:
        status, treatment, water, nutrients = ADVICE[result]
    else:
        status, treatment, water, nutrients = "Not sure", "Take a clearer photo or ask your local KVK.", "", ""
    return {"status": status, "treatment": treatment, "water": water, "nutrients": nutrients, "source": source}


def ask_gemini(image, key, model):
    small = image.copy()
    small.thumbnail((1024, 1024))
    buf = BytesIO()
    small.save(buf, "JPEG")
    body = {"contents": [{"parts": [
                {"text": PROMPT},
                {"inline_data": {"mime_type": "image/jpeg", "data": base64.b64encode(buf.getvalue()).decode()}}]}],
            "generationConfig": {"responseMimeType": "application/json"}}
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=30) as r:
        parts = json.load(r)["candidates"][0]["content"]["parts"]
    return json.loads("".join(p.get("text", "") for p in parts))["result"]


def ask_local(image):
    if not MODEL.exists():
        raise HTTPException(503, "Train the health model first.")
    try:
        import torch
        from torch import nn
        from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small
    except ImportError:
        raise HTTPException(503, "The online check is unavailable. Please try again later.")

    saved = torch.load(MODEL, weights_only=True)
    if saved["classes"] != ["healthy", "not_healthy"]:
        raise HTTPException(503, "Train the health model first.")
    model = mobilenet_v3_small()
    model.classifier[-1] = nn.Linear(model.classifier[-1].in_features, 2)
    model.load_state_dict(saved["state"])
    model.eval()
    x = MobileNet_V3_Small_Weights.DEFAULT.transforms()(image).unsqueeze(0)
    with torch.no_grad():
        score, i = model(x).softmax(1)[0].max(0)
    return saved["classes"][int(i)] if score >= 0.75 else "unsure"


@router.post("/api/leaf")
def check_leaf(data: bytes = Body(media_type="application/octet-stream")):
    from PIL import Image, ImageOps

    try:
        image = ImageOps.exif_transpose(Image.open(BytesIO(data))).convert("RGB")
    except Exception:
        raise HTTPException(400, "That file is not a readable image.")
    key = os.getenv("GEMINI_API_KEY")
    if key:
        main = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")
        # try the main model twice, then a lighter one, in case Google is busy
        for attempt, model in enumerate([main, main, "gemini-3.5-flash-lite"]):
            try:
                return report(ask_gemini(image, key, model), "Checked by online AI (Gemini).")
            except Exception as err:
                print(f"Gemini failed ({model}): {err}", flush=True)
                if attempt < 2:
                    time.sleep(3)
    else:
        print("GEMINI_API_KEY is not set.", flush=True)
    if not MODEL.exists():
        raise HTTPException(503, "The online check is busy. Please try again in a minute.")
    return report(ask_local(image), "Checked by the offline model, which knows few crops.")
