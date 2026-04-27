from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime # Add this import at the top
from typing import Dict
import random

app = FastAPI()
load_dotenv()
ATLAS_URI = os.getenv("MONGO_URI")

client = AsyncIOMotorClient(ATLAS_URI)
db = client.pcos_db             
collection = db.symptoms_logs

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FoodRequest(BaseModel):
    pcos_type: str         # e.g., "LEAN_PCOS", "NORMAL_PCOS", "HORMONE_BALANCE"
    probability: float     # PCOS risk probability
    bmi: float
    diet: str              # "veg" or "nonVeg"
    symptoms: Dict[str, int]

# ✅ Clean schema (matches training exactly)
class PCOSInput(BaseModel):
    age: float
    bmi: float
    cycle_length: float
    weight_gain: int
    hair_growth: int
    skin_darkening: int
    hair_loss: int
    pimples: int
    fast_food: int
    exercise: int

# Load model
model = joblib.load("pcos_model.pkl")

@app.post("/predict")
async def predict(data: PCOSInput):

    # Convert directly (no column mapping needed anymore)
    input_df = pd.DataFrame([{
        "age": data.age,
        "bmi": data.bmi,
        "cycle_length": data.cycle_length,
        "weight_gain": data.weight_gain,
        "hair_growth": data.hair_growth,
        "skin_darkening": data.skin_darkening,
        "hair_loss": data.hair_loss,
        "pimples": data.pimples,
        "fast_food": data.fast_food,
        "exercise": data.exercise
    }])


    prediction = model.predict(input_df)[0]

    try:
        probability = model.predict_proba(input_df)[0][1]
    except:
        probability = 0.5

    result_status = "Yes" if int(prediction) == 1 else "No"
    risk_probability = float(probability)

    # NEW: Create a document to save in MongoDB
    log_entry = {
        "age": data.age,
        "bmi": data.bmi,
        "cycle_length": data.cycle_length,
        "weight_gain": data.weight_gain,
        "hair_growth": data.hair_growth,
        "skin_darkening": data.skin_darkening,
        "hair_loss": data.hair_loss,
        "pimples": data.pimples,
        "fast_food": data.fast_food,
        "exercise": data.exercise,
        "pcos_risk": result_status,
        "probability": risk_probability,
        "timestamp": datetime.now() # Stores when the test was taken
    }

    # Insert into MongoDB
    await collection.insert_one(log_entry)

    return {
        "PCOS_Risk": result_status,
        "Probability":risk_probability
    }

@app.get("/api/symptoms")
async def get_symptoms():
    try:
        logs = []
        cursor = collection.find({}).sort("timestamp", -1)
        async for doc in cursor:
            doc["_id"] = str(doc["_id"]) # Convert MongoDB ID to string
            logs.append(doc)
        return {"data": logs}
    except Exception as e:
        return {"error": str(e)}


@app.post("/food_recommendation")
async def food_recommendation(req: FoodRequest):
    """
    Generate food plan dynamically based on PCOS type, diet, and symptoms.
    """
    if req.diet not in ["veg", "nonVeg"]:
        return {"error": "Invalid diet type"}
    # Example dynamic rules — you can expand this with AI model later
    base_foods = {
        "veg": {
            "breakfast": ["Oatmeal", "Smoothie", "Chia pudding", "Avocado toast"],
            "lunch": ["Quinoa salad", "Lentil soup", "Veg stir fry", "Chickpea salad"],
            "dinner": ["Grilled vegetables", "Vegetable soup", "Tofu curry", "Lentil stew"],
            "snacks": ["Almonds", "Walnuts", "Greek yogurt", "Carrot sticks"],
        },
        "nonVeg": {
            "breakfast": ["Omelet", "Boiled eggs", "Protein smoothie"],
            "lunch": ["Grilled chicken salad", "Fish curry", "Egg curry"],
            "dinner": ["Grilled fish", "Chicken stir fry", "Egg soup"],
            "snacks": ["Boiled eggs", "Almonds", "Berries", "Yogurt"],
        }
    }

    # Modify dynamically based on BMI, PCOS type, and symptoms
    foods = base_foods[req.diet]

    # Example: if probability high, prefer low-carb meals
    if req.probability > 0.7:
        foods["breakfast"] = random.sample(foods["breakfast"], 2)
        foods["lunch"] = random.sample(foods["lunch"], 2)
        foods["dinner"] = random.sample(foods["dinner"], 2)
        foods["snacks"] = random.sample(foods["snacks"], 2)

    return foods