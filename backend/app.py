import os
import joblib
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

# ─────────────────────────────────────────────
# App initialisation
# ─────────────────────────────────────────────
app = Flask(__name__)

# Allow requests from React dev server (localhost:3000)
# and any other origin during development
CORS(app, resources={r"/*": {"origins": "*"}})


# ─────────────────────────────────────────────
# Load ML artifacts at startup — NOT inside route
# Loading here means they are loaded once when the
# server starts, not on every request. This keeps
# response times fast.
# ─────────────────────────────────────────────
BASE_DIR  = os.path.dirname(os.path.abspath(__file__))

model     = joblib.load(os.path.join(BASE_DIR, 'heart_model.pkl'))
scaler    = joblib.load(os.path.join(BASE_DIR, 'scaler.pkl'))
threshold = joblib.load(os.path.join(BASE_DIR, 'threshold.pkl'))['threshold']

# Feature order must match exactly what the model was trained on
FEATURE_ORDER = list(model.feature_names_in_)

print(f"Model loaded:     {type(model).__name__}")
print(f"Features:         {FEATURE_ORDER}")
print(f"Threshold:        {threshold}")


# ─────────────────────────────────────────────
# Validation rules for every input field
# Each field has: type, min value, max value
# These ranges are based on the dataset's
# clinical plausibility checks from Phase 3
# ─────────────────────────────────────────────
VALIDATION_RULES = {
    'age':      {'type': float, 'min': 1,    'max': 120},
    'sex':      {'type': int,   'min': 0,    'max': 1},
    'cp':       {'type': int,   'min': 1,    'max': 4},
    'trestbps': {'type': float, 'min': 50,   'max': 250},
    'chol':     {'type': float, 'min': 50,   'max': 700},
    'fbs':      {'type': int,   'min': 0,    'max': 1},
    'restecg':  {'type': int,   'min': 0,    'max': 2},
    'thalach':  {'type': float, 'min': 50,   'max': 250},
    'exang':    {'type': int,   'min': 0,    'max': 1},
    'oldpeak':  {'type': float, 'min': 0,    'max': 10},
    'slope':    {'type': int,   'min': 1,    'max': 3},
    'ca':       {'type': int,   'min': 0,    'max': 3},
    'thal':     {'type': int,   'min': 1,    'max': 7},
}


# ─────────────────────────────────────────────
# Risk band mapping
# Maps probability to a human-readable label
# These five bands correspond to what the
# React frontend will display to the user
# ─────────────────────────────────────────────
def get_risk_band(probability):
    if probability < 0.30:
        return {
            'label':       'No Significant Risk',
            'level':        1,
            'color':       'green',
            'advice':      'No significant cardiovascular risk detected. '
                           'Maintain a healthy lifestyle and schedule '
                           'regular check-ups.',
            'urgency':     'routine'
        }
    elif probability < 0.50:
        return {
            'label':       'Low Risk',
            'level':        2,
            'color':       'lightgreen',
            'advice':      'Low cardiovascular risk detected. Consider '
                           'discussing your heart health at your next '
                           'routine medical appointment.',
            'urgency':     'routine'
        }
    elif probability < 0.70:
        return {
            'label':       'Moderate Risk',
            'level':        3,
            'color':       'orange',
            'advice':      'Moderate cardiovascular risk detected. '
                           'A consultation with a physician is advised '
                           'to evaluate your risk factors.',
            'urgency':     'soon'
        }
    elif probability < 0.85:
        return {
            'label':       'High Risk',
            'level':        4,
            'color':       'red',
            'advice':      'High cardiovascular risk detected. Please '
                           'seek medical evaluation as soon as possible.',
            'urgency':     'prompt'
        }
    else:
        return {
            'label':       'Very High Risk',
            'level':        5,
            'color':       'darkred',
            'advice':      'Very high cardiovascular risk detected. '
                           'Please seek urgent medical attention.',
            'urgency':     'urgent'
        }


# ─────────────────────────────────────────────
# Input validation function
# Returns (cleaned_data, error_message)
# If validation passes: (dict, None)
# If validation fails:  (None, str)
# ─────────────────────────────────────────────
def validate_input(data):
    cleaned = {}

    for field, rules in VALIDATION_RULES.items():

        # Check field is present
        if field not in data:
            return None, f"Missing required field: '{field}'"

        # Check field is not empty
        if data[field] == '' or data[field] is None:
            return None, f"Field '{field}' cannot be empty"

        # Try to convert to correct type
        try:
            value = rules['type'](data[field])
        except (ValueError, TypeError):
            return None, (f"Field '{field}' must be a number, "
                          f"got: '{data[field]}'")

        # Check range
        if value < rules['min'] or value > rules['max']:
            return None, (f"Field '{field}' must be between "
                          f"{rules['min']} and {rules['max']}, "
                          f"got: {value}")

        cleaned[field] = value

    return cleaned, None


# ─────────────────────────────────────────────
# Health check endpoint
# Lets you confirm the server is running
# Visit http://localhost:5000/ in your browser
# ─────────────────────────────────────────────
@app.route('/', methods=['GET'])
def health_check():
    return jsonify({
        'status':    'running',
        'model':     type(model).__name__,
        'threshold': threshold,
        'features':  FEATURE_ORDER
    })


# ─────────────────────────────────────────────
# Main prediction endpoint
# Accepts POST requests with JSON body
# Returns prediction + full risk assessment
# ─────────────────────────────────────────────
@app.route('/predict', methods=['POST'])
def predict():

    # ── 1. Parse incoming JSON ──────────────────
    try:
        data = request.get_json(force=True)
    except Exception:
        return jsonify({
            'error': 'Invalid JSON in request body'
        }), 400

    if not data:
        return jsonify({
            'error': 'Request body is empty'
        }), 400

    # ── 2. Validate all inputs ──────────────────
    cleaned_data, error = validate_input(data)
    if error:
        return jsonify({'error': error}), 422

    # ── 3. Build DataFrame in correct column order
    input_df = pd.DataFrame([cleaned_data])[FEATURE_ORDER]

    # ── 4. Scale using the fitted scaler ─────────
    input_scaled = scaler.transform(input_df)

    # ── 5. Get probability from model ────────────
    probability = float(model.predict_proba(input_scaled)[0][1])

    # ── 6. Apply threshold ───────────────────────
    prediction  = int(probability >= threshold)

    # ── 7. Get risk band details ─────────────────
    risk_info   = get_risk_band(probability)

    # ── 8. Build and return response ─────────────
    response = {
        'prediction':      prediction,
        'has_disease':     bool(prediction == 1),
        'probability':     round(probability * 100, 1),
        'threshold_used':  threshold,
        'risk':            risk_info,
        'disclaimer':      (
            'This tool is for educational purposes only and does not '
            'constitute medical advice. Always consult a qualified '
            'physician for any health concerns.'
        )
    }

    return jsonify(response), 200


# ─────────────────────────────────────────────
# Run the server
# debug=True gives you auto-reload on file save
# and detailed error messages during development
# ─────────────────────────────────────────────
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)