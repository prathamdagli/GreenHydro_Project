import pandas as pd
import joblib
import re
import fitz  # PyMuPDF
from sklearn.ensemble import RandomForestRegressor
import os
from flask import Flask, request, jsonify

# Fixed CSV path
CSV_PATH = r"V:\hydrogen_mock_1000.csv"
MODEL_PATH = "rf_model.pkl"
FEATURES_PATH = "features.pkl"

app = Flask(__name__)

# -----------------------
# 1. Train Model (only if not saved)
# -----------------------
def train_and_save_model(csv_path=CSV_PATH):
    df = pd.read_csv(csv_path)
    df = pd.get_dummies(df, columns=["Location"], drop_first=True)

    X = df.drop("Plant_Capacity_kg_day", axis=1)
    y = df["Plant_Capacity_kg_day"]

    rf = RandomForestRegressor(n_estimators=100, random_state=42)
    rf.fit(X, y)

    joblib.dump(rf, MODEL_PATH)
    joblib.dump(list(X.columns), FEATURES_PATH)


# -----------------------
# 2. Extract multiple records from PDF
# -----------------------
def extract_data_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    text = ""
    for page in doc:
        text += page.get_text()

    blocks = re.split(r"\n\s*\n", text.strip())
    records = []

    for block in blocks:
        data = {
            "Solar_Irradiance_kWh_m2": None,
            "Temperature_C": None,
            "Wind_Speed_m_s": None,
            "Cloud_Cover_pct": None,
            "Energy_Input_kW": None,
            "Plant_Capacity_kg_day": None,
            "Location": None,
        }

        def safe_extract(pattern, cast=float):
            match = re.search(pattern, block, re.IGNORECASE)
            return cast(match.group(1)) if match else None

        data["Solar_Irradiance_kWh_m2"] = safe_extract(r"Solar Irradiance[:\s]*([\d.]+)")
        data["Temperature_C"] = safe_extract(r"Temperature[:\s]*([\d.]+)")
        data["Wind_Speed_m_s"] = safe_extract(r"Wind Speed[:\s]*([\d.]+)")
        data["Cloud_Cover_pct"] = safe_extract(r"Cloud Cover[:\s]*([\d.]+)", int)
        data["Energy_Input_kW"] = safe_extract(r"Energy Input[:\s]*([\d.]+)", int)
        data["Plant_Capacity_kg_day"] = safe_extract(r"Plant Capacity[:\s]*([\d.]+)", int)

        loc_match = re.search(r"Location[:\s]*([A-Za-z ]+)", block)
        data["Location"] = loc_match.group(1).strip() if loc_match else "Unknown"

        if any(value is not None for value in data.values()):
            records.append(data)

    df = pd.DataFrame(records)
    return df


# -----------------------
# 3. Predict + Suspicious Check
# -----------------------
def check_pdf(pdf_path, model_path=MODEL_PATH, features_path=FEATURES_PATH, tolerance=0.2):
    if not os.path.exists(model_path) or not os.path.exists(features_path):
        train_and_save_model()

    rf = joblib.load(model_path)
    features = joblib.load(features_path)

    df = extract_data_from_pdf(pdf_path)
    results = []

    for _, row in df.iterrows():
        reported = row["Plant_Capacity_kg_day"]

        irradiance = row["Solar_Irradiance_kWh_m2"]
        if irradiance is not None and (irradiance < 2 or irradiance > 7):
            results.append({
                "Location": row["Location"],
                "Reported_Capacity": reported,
                "Predicted_Capacity": None,
                "Status": "Error: Irradiance Out of Range"
            })
            continue

        temp_df = pd.DataFrame([row])
        temp_df = pd.get_dummies(temp_df, columns=["Location"], drop_first=True)

        for col in features:
            if col not in temp_df.columns:
                temp_df[col] = 0
        temp_df = temp_df[features]

        predicted = rf.predict(temp_df)[0]

        if reported < predicted * 0.7:
            status = "Reported Lower (Possible Loss/Underproduction)"
        elif abs(predicted - reported) > tolerance * reported:
            status = "Suspicious"
        else:
            status = "Normal"

        results.append({
            "Location": row["Location"],
            "Reported_Capacity": reported,
            "Predicted_Capacity": round(predicted, 2),
            "Status": status
        })

    results_df = pd.DataFrame(results)
    return results_df


# -----------------------
# 4. Flask API Endpoint
# -----------------------
@app.route("/analyze", methods=["POST"])
def analyze_pdf():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    pdf_file = request.files["file"]
    pdf_path = os.path.join("uploads", pdf_file.filename)
    os.makedirs("uploads", exist_ok=True)
    pdf_file.save(pdf_path)

    results_df = check_pdf(pdf_path)
    results_json = results_df.to_dict(orient="records")

    return jsonify({"results": results_json})


if __name__ == "__main__":
    app.run(debug=True)
