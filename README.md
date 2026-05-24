# CardioPredict — Heart Disease Risk Prediction System

A web-based machine learning system that predicts cardiovascular disease 
risk probability using patient health parameters, built with React, Flask, 
and scikit-learn.

---

## Live Demo

![Home Page](screenshots/home.png)
![Prediction Form](screenshots/form.png)
![Results Page](screenshots/results.png)

---

## Problem Statement

To develop a web-based machine learning system that predicts the probability 
of heart disease risk using patient health parameters, presented across five 
clinically meaningful risk bands with plain-English advice.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React, React Router, Axios, Vite  |
| Backend    | Python, Flask, Flask-CORS         |
| ML         | scikit-learn, pandas, numpy       |
| Model      | Random Forest Classifier          |
| Deployment | Local (dev), extensible to cloud  |

---

## Dataset

**UCI Heart Disease Dataset — Combined (Cleveland + Hungarian + Switzerland + VA Long Beach)**

- Source: [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/45/heart+disease)
- Citation: Janosi, A., Steinbrunn, W., Pfisterer, M., & Detrano, R. (1989). 
  Heart Disease [Dataset]. UCI ML Repository. https://doi.org/10.24432/C52P4X
- Records: 920 patients across 4 hospitals
- Features: 13 clinical parameters
- Target: Binary (disease present/absent)

### Dataset challenges addressed
- 172 biologically impossible zero-cholesterol values identified and corrected
- 12 negative ST depression values clipped to zero
- KNN imputation (K=5) applied to handle up to 99% missingness in some 
  columns across certain hospital subsets
- Cross-institutional variance managed by dropping the source identifier 
  to prevent data leakage

---

## Model Performance

| Metric    | Score  |
|-----------|--------|
| Accuracy  | 82.07% |
| Recall    | 94.12% |
| Precision | 78.05% |
| F1 Score  | 85.33% |
| ROC-AUC   | 91.00% |

**False negatives: 6 out of 102 disease cases** (at threshold 0.30)

### Model selection rationale
Four models were trained and compared — Logistic Regression, Random Forest, 
Gradient Boosting, and SVM. Random Forest was selected for its highest recall 
(94.1%) and ROC-AUC (91.0%). The classification threshold was tuned from the 
default 0.50 to 0.30 to prioritise recall, reducing false negatives from 10 
to 6 out of 102 disease cases. In a medical screening context, missing a true 
diagnosis carries greater cost than a false alarm.

---

## Project Structure
CardioPredict/
├── dataset/                  # Raw and processed data files
├── notebooks/
│   └── heart_model.ipynb     # Full ML pipeline (EDA → Model)
├── backend/
│   ├── app.py                # Flask REST API
│   ├── heart_model.pkl       # Trained Random Forest model
│   ├── scaler.pkl            # Fitted StandardScaler
│   ├── threshold.pkl         # Classification threshold (0.30)
│   └── requirements.txt      # Python dependencies
├── frontend/
│   └── src/
│       ├── pages/            # Home, PredictionForm, Results
│       ├── components/       # Navbar, RiskMeter, Disclaimer
│       └── api/              # Axios API connector
└── README.md

---

## Setup & Installation

### Prerequisites
- Python 3.11+
- Node.js 20+
- npm

### Backend setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py
```
Backend runs at `http://localhost:5000`

### Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`

---

## API Reference

### GET /
Health check — confirms server is running and model is loaded.

### POST /predict
Accepts a JSON body with 13 clinical parameters. Returns prediction,
probability, risk band, and medical advice.

**Request body:**
```json
{
  "age": 55, "sex": 1, "cp": 4, "trestbps": 140,
  "chol": 250, "fbs": 0, "restecg": 1, "thalach": 150,
  "exang": 1, "oldpeak": 2.0, "slope": 2, "ca": 1, "thal": 7
}
```

**Response:**
```json
{
  "prediction": 1,
  "has_disease": true,
  "probability": 96.3,
  "risk": {
    "label": "Very High Risk",
    "level": 5,
    "advice": "Very high cardiovascular risk detected...",
    "urgency": "urgent"
  },
  "disclaimer": "This tool is for educational purposes only..."
}
```

---

## Input Features

| Feature   | Description                          | Range     |
|-----------|--------------------------------------|-----------|
| age       | Age in years                         | 1–120     |
| sex       | Sex (1=Male, 0=Female)               | 0–1       |
| cp        | Chest pain type (1–4)                | 1–4       |
| trestbps  | Resting blood pressure (mm Hg)       | 50–250    |
| chol      | Serum cholesterol (mg/dl)            | 50–700    |
| fbs       | Fasting blood sugar > 120 mg/dl      | 0–1       |
| restecg   | Resting ECG results (0–2)            | 0–2       |
| thalach   | Maximum heart rate achieved          | 50–250    |
| exang     | Exercise induced angina              | 0–1       |
| oldpeak   | ST depression (exercise vs rest)     | 0–10      |
| slope     | Slope of peak exercise ST segment    | 1–3       |
| ca        | Major vessels coloured (0–3)         | 0–3       |
| thal      | Thalassemia type                     | 3, 6, 7   |

---

## Limitations

- Trained on a dataset of 920 records — larger datasets would improve 
  generalisation
- Switzerland and VA Long Beach subsets had severe missing data (up to 99% 
  in some columns) — KNN imputation estimates these values but cannot 
  fully recover lost information
- The model is a screening tool, not a diagnostic instrument
- Performance may vary across populations not well represented in the 
  training data

---

## Medical Disclaimer

This tool is for educational purposes only and does not constitute medical 
advice. Predictions made by this system should not be used as a substitute 
for professional medical diagnosis or treatment. Always consult a qualified 
physician for any health concerns.

---

## Citation

Janosi, A., Steinbrunn, W., Pfisterer, M., & Detrano, R. (1989). 
Heart Disease [Dataset]. UCI Machine Learning Repository. 
https://doi.org/10.24432/C52P4X