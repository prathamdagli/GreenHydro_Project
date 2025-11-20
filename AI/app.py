from flask import Flask, request, jsonify
import os
import joblib
import pandas as pd
import tempfile
import json
from final import check_pdf, train_and_save_model, MODEL_PATH, FEATURES_PATH, CSV_PATH
import PyPDF2
import io

app = Flask(__name__)

# Ensure model is trained and saved
try:
    if not os.path.exists(MODEL_PATH) or not os.path.exists(FEATURES_PATH):
        print("⚠ Model or features not found. Training model...")
        train_and_save_model(CSV_PATH)
    else:
        print("✅ Model and features already exist.")
except Exception as e:
    print(f"Error during model setup: {e}")
    raise

def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    except Exception as e:
        raise Exception(f"Error extracting text from PDF: {str(e)}")

def process_text_data(text_data):
    """Process text data and create a temporary PDF-like structure for analysis"""
    # Create a temporary file with the text data
    with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.txt') as tmp_file:
        tmp_file.write(text_data)
        temp_path = tmp_file.name
    
    try:
        # For text input, we'll create a simple analysis
        # This is a simplified version - in production you'd want more sophisticated text parsing
        lines = text_data.split('\n')
        data_points = []
        
        for line in lines:
            if any(keyword in line.lower() for keyword in ['solar', 'temperature', 'wind', 'cloud', 'energy', 'capacity']):
                data_points.append(line)
        
        # Create a mock result for text input
        return {
            "input_type": "text",
            "data_points_found": len(data_points),
            "analysis": "Text analysis completed",
            "recommendation": "Manual review recommended for text input"
        }
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

# API route to receive PDF and return model results
@app.route("/upload_pdf", methods=["POST"])
def upload_pdf():
    try:
        # Check if it's a file upload or text input
        if 'file' in request.files:
            pdf_file = request.files['file']
            
            if pdf_file.filename == "":
                return jsonify({"error": "No file selected"}), 400

            if not pdf_file.filename.lower().endswith(".pdf"):
                return jsonify({"error": "Invalid file type. Please upload a PDF"}), 400

            # Use a temporary file safely
            with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
                temp_pdf_path = tmp_file.name
                pdf_file.save(temp_pdf_path)

            try:
                # Run your existing model on the PDF
                results_df = check_pdf(temp_pdf_path, model_path=MODEL_PATH, features_path=FEATURES_PATH)
                results_json = results_df.to_dict(orient="records")
                
                # Calculate summary statistics
                total_records = len(results_json)
                suspicious_count = sum(1 for record in results_json if "Suspicious" in record.get("Status", ""))
                normal_count = sum(1 for record in results_json if "Normal" in record.get("Status", ""))
                
                summary = {
                    "total_records": total_records,
                    "suspicious_count": suspicious_count,
                    "normal_count": normal_count,
                    "suspicious_percentage": (suspicious_count / total_records * 100) if total_records > 0 else 0
                }
                
                return jsonify({
                    "success": True,
                    "input_type": "pdf",
                    "summary": summary,
                    "results": results_json,
                    "message": f"Processed {total_records} records from PDF"
                })
                
            finally:
                # Clean up temporary PDF
                if os.path.exists(temp_pdf_path):
                    os.remove(temp_pdf_path)
                    
        elif 'text' in request.form:
            text_data = request.form['text']
            
            if not text_data.strip():
                return jsonify({"error": "No text provided"}), 400
                
            # Process text input
            text_result = process_text_data(text_data)
            
            return jsonify({
                "success": True,
                "input_type": "text",
                "results": [text_result],
                "message": "Text analysis completed"
            })
            
        else:
            return jsonify({"error": "No file or text provided"}), 400
            
    except Exception as e:
        return jsonify({"error": f"Error processing request: {str(e)}"}), 500

# Health check endpoint
@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "model_loaded": os.path.exists(MODEL_PATH)})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)