from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import numpy as np
import os
from narrative import generate_narrative

app = FastAPI(title="PlaceIQ API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "model.pkl"
if os.path.exists(MODEL_PATH):
    model = joblib.load("model.pkl")
    le_course = joblib.load("le_course.pkl")
    le_region = joblib.load("le_region.pkl")
    le_outcome = joblib.load("le_outcome.pkl")
else:
    model = None

class StudentInput(BaseModel):
    cgpa: float = Field(..., ge=0.0, le=10.0)
    internship_months: int = Field(..., ge=0, le=24)
    institute_tier: int = Field(..., ge=1, le=4)
    course: str
    region: str
    hiring_index: float = Field(..., ge=0.0, le=1.0)
    backlogs: int = Field(default=0, ge=0)

@app.get("/")
def root():
    return {"message": "PlaceIQ API is live 🚀", "version": "1.0.0"}

@app.post("/predict")
def predict(student: StudentInput):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Run train.py first.")

    try:
        course_enc = le_course.transform([student.course])[0]
    except ValueError:
        course_enc = 0

    try:
        region_enc = le_region.transform([student.region])[0]
    except ValueError:
        region_enc = 0

    features = np.array([[
        student.cgpa, student.internship_months, student.institute_tier,
        course_enc, region_enc, student.hiring_index, student.backlogs
    ]])

    pred_class = model.predict(features)[0]
    pred_proba = model.predict_proba(features)[0]
    outcome = le_outcome.inverse_transform([pred_class])[0]

    proba_map = {
        "placed_3m":  {"3_months": 90, "6_months": 97, "12_months": 99},
        "placed_6m":  {"3_months": 40, "6_months": 80, "12_months": 95},
        "placed_12m": {"3_months": 15, "6_months": 45, "12_months": 75},
        "at_risk":    {"3_months": 5,  "6_months": 20, "12_months": 45},
    }

    placement_proba = proba_map.get(outcome, {"3_months": 50, "6_months": 70, "12_months": 85})
    risk_score = int(max(pred_proba) * 100)

    salary_bands = {
        "placed_3m":  {"min": "₹6 LPA", "max": "₹18 LPA", "median": "₹10 LPA"},
        "placed_6m":  {"min": "₹4 LPA", "max": "₹9 LPA",  "median": "₹6 LPA"},
        "placed_12m": {"min": "₹3 LPA", "max": "₹6 LPA",  "median": "₹4 LPA"},
        "at_risk":    {"min": "₹2 LPA", "max": "₹4 LPA",  "median": "₹3 LPA"},
    }
    salary = salary_bands.get(outcome, salary_bands["placed_6m"])

    narrative_data = generate_narrative(
        cgpa=student.cgpa,
        internship_months=student.internship_months,
        institute_tier=student.institute_tier,
        hiring_index=student.hiring_index,
        backlogs=student.backlogs,
        outcome=outcome,
        risk_score=risk_score
    )

    return {
        "placement_outcome": outcome,
        "placement_probability": placement_proba,
        "risk_score": risk_score,
        "salary_band": salary,
        "risk_level": narrative_data["risk_level"],
        "narrative": narrative_data["narrative"],
        "strengths": narrative_data["strengths"],
        "concerns": narrative_data["concerns"],
        "recommended_actions": narrative_data["recommended_actions"]
    }

@app.get("/health")
def health():
    return {"status": "healthy", "model_loaded": model is not None}