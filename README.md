# PlaceIQ 
### AI-Powered Placement Risk Predictor — TenzorX 2026

PlaceIQ predicts student placement probability, expected salary, and risk level
to help lenders make smarter education loan decisions.

---

## Features
- XGBoost ML model with 99% accuracy
- Placement probability at 3, 6, 12 months
- Expected salary band prediction
- AI risk narrative in plain English
- FastAPI backend + React dashboard

---

## Tech Stack
- Frontend: React + Vite
- Backend: FastAPI (Python)
- ML Model: XGBoost + Scikit-learn
- Integration: Axios + CORS

---

## How to Run Locally

### Step 1 — Clone the repo
git clone https://github.com/KishorKumar-R/PlaceIQ.git
cd PlaceIQ

### Step 2 — Setup Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python synthetic_data.py
python train.py
uvicorn main:app --reload --port 8000

### Step 3 — Setup Frontend
cd frontend
npm install
npm run dev

### Step 4 — Open in browser
Backend API: http://localhost:8000/docs
Frontend Dashboard: http://localhost:5173

---

## ML Model Details
- Dataset: PlaceIQ Synthetic Training Set v1
- 300 students, 8 institutes, 4 course types, 3 regions
- Algorithm: XGBoost Classifier
- Accuracy: 99% on held-out test set
- Top Features: CGPA, Internship Months, Institute Tier

---

## Project Structure
PlaceIQ/
├── backend/
│   ├── main.py
│   ├── train.py
│   ├── narrative.py
│   ├── synthetic_data.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   ├── main.jsx
    │   └── components/
    │       ├── StudentForm.jsx
    │       └── RiskDashboard.jsx
    └── package.json

---

## 👥 Team
- Kishorkumarrcse — TenzorX 2026
