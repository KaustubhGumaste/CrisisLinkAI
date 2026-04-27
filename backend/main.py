from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
import json

# =====================================
# ADD YOUR GEMINI API KEY HERE
# =====================================
genai.configure(api_key="AIzaSyDcAnhNvgNl54Ayz-DIyDv9HJmNxJ9y6mM")

# Gemini model
model = genai.GenerativeModel("gemini-1.5-flash-latest")

# FastAPI app
app = FastAPI()

# CORS for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body model
class Incident(BaseModel):
    description: str

# Home route
@app.get("/")
def home():
    return {"message": "CrisisLink AI Backend Running"}

# Analyze route
@app.post("/analyze")
def analyze(data: Incident):
    try:
        prompt = f"""
You are an emergency response AI assistant.

Analyze the following incident report:

"{data.description}"

Return ONLY valid JSON in this format:

{{
"type":"Emergency Type",
"severity":"Low/Medium/High/Critical",
"responders":["Responder1","Responder2"]
}}
"""

        print("Sending request to Gemini...")

        response = model.generate_content(prompt)

        print("Gemini Raw Response:", response.text)

        text = response.text.strip()
        text = text.replace("```json", "").replace("```", "").strip()

        result = json.loads(text)

        return result

    except Exception as e:
        print("Gemini Error:", str(e))

        # fallback system
        desc = data.description.lower()

        if "fire" in desc:
            return {
                "type": "Fire",
                "severity": "Critical",
                "responders": ["Fire Brigade", "Ambulance"]
            }

        elif "accident" in desc or "crash" in desc:
            return {
                "type": "Road Accident",
                "severity": "High",
                "responders": ["Ambulance", "Police"]
            }

        elif "pain" in desc or "medical" in desc:
            return {
                "type": "Medical Emergency",
                "severity": "High",
                "responders": ["Ambulance"]
            }

        else:
            return {
                "type": "Unknown Emergency",
                "severity": "Medium",
                "responders": ["Police"]
            }