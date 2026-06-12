from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from PIL import Image
import numpy as np
import os
import base64
import io
import requests
import datetime
from openpyxl import Workbook, load_workbook

# --- CONFIG ---
MODEL_PATH = "python/breed.h5"  # Ensure this path is correct
IMG_SIZE = (224, 224)
EXCEL_FILE = "D:\projects\indibreed\python\predictions.xlsx"

# === Flask app ===
app = Flask(__name__)
CORS(app)  # Enable CORS for React communication
app.config['UPLOAD_FOLDER'] = 'uploads'

if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

# === Excel setup ===
if not os.path.exists(EXCEL_FILE):
    wb = Workbook()
    ws = wb.active
    ws.title = "Predictions"
    ws.append(["Timestamp", "Image Filename", "AI Output"])
    wb.save(EXCEL_FILE)

# === Load class names ===
def load_class_names(train_dir):
    if not os.path.exists(train_dir):
        return []
    return sorted([f for f in os.listdir(train_dir) if os.path.isdir(os.path.join(train_dir, f))])

class_names = load_class_names(TRAIN_DIR)

# === Load model ===
def load_model():
    if not os.path.exists(MODEL_PATH):
        print(f"Model file not found at {MODEL_PATH}")
        return None
    try:
        return tf.keras.models.load_model(MODEL_PATH)
    except Exception as e:
        print(f"Error loading model: {e}")
        return None

model = load_model()

# === Breed details ===
breed_details = {
    "GIR Male": {"Age": "15 - 12 YEARS", "Milk Yield": "No milk"},
    "GIR Female": {"Age": "15 - 12 YEARS", "Milk Yield": "1200-2000 KG/lactation"},
    "Sahiwal Male": {"Age": "20 - 24 YEARS", "Milk Yield": "No milk"},
    "Sahiwal Female": {"Age": "20 - 24 YEARS", "Milk Yield": "1400-2500 kgs per lactation"},
    "PULLIKULAM": {"Age": "20 YEARS", "Milk Yield": "No milk"},
}

# === Prediction function ===
def predict(image: Image.Image, top_k=3):
    if model is None or not class_names:
        return []
    try:
        if image.mode != "RGB":
            image = image.convert("RGB")
        img = image.resize(IMG_SIZE)
        img_array = tf.keras.utils.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) / 255.0

        predictions = model.predict(img_array)[0]
        top_indices = predictions.argsort()[-top_k:][::-1]

        results = []
        for idx in top_indices:
            if idx < len(class_names):
                breed_name = class_names[idx]
                confidence = float(predictions[idx])
                details = breed_details.get(breed_name, {"Info": "Details not available"})
                results.append({"breed": breed_name, "confidence": confidence, "details": details})
        return results
    except Exception as e:
        print(f"Error during prediction: {e}")
        return []

# === AI Verification function ===
def verify_with_ai(image_data, prediction):
    api_key = "AIzaSyCKtkleTOEK_SU2o0IGc0P38XQy-dJPRZg"  # Replace with your actual API key
    api_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key={api_key}"

    prompt = f"My local model predicted: {prediction}. Verify or correct this cattle breed from the image. If the image is not a cattle, ox, or buffalo, show a message saying it's not a breed and describe the image. If it is a known breed, give the final output and fetch details from this list in vertical order: {', '.join(breed_details.keys())}. Do not say 'correct' or 'incorrect'."

    buffered = io.BytesIO()
    image_data.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")

    payload = {"contents": [{"role": "user", "parts": [{"text": prompt}, {"inlineData": {"mimeType": "image/png", "data": img_str}}]}]}
    
    try:
        response = requests.post(api_url, json=payload, headers={'Content-Type': 'application/json'})
        response.raise_for_status()
        result = response.json()
        return result['candidates'][0]['content']['parts'][0]['text']
    except requests.exceptions.RequestException as err:
        print(f"Request Error: {err}")
        return "AI verification unavailable due to a network or API issue. Please try again later."
    except Exception as e:
        print(f"An unexpected error occurred during AI verification: {e}")
        return "AI verification unavailable."

# === Save to Excel ===
def save_to_excel(filename, ai_output):
    try:
        if os.path.exists(EXCEL_FILE):
            wb = load_workbook(EXCEL_FILE)
            ws = wb.active
        else:
            wb = Workbook()
            ws = wb.active
            ws.append(["Timestamp", "Image Filename", "AI Output"])
        
        ws.append([
            datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            filename,
            ai_output
        ])
        wb.save(EXCEL_FILE)
    except Exception as e:
        print(f"Excel save error: {e}")

# === API Route for Prediction ===
@app.route("/predict", methods=["POST"])
def predict_route():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400
    
    if file:
        try:
            image = Image.open(file.stream)
            filename = file.filename
            
            results = predict(image, top_k=3)
            
            if not results:
                return jsonify({"error": "Prediction failed. Please try again."}), 500
            
            top_prediction = results[0]['breed']
            top_confidence = results[0]['confidence']
            
            # Decide if top-3 or single prediction is sent to AI
            if top_confidence < 0.50:
                predictions_for_ai = [res['breed'] for res in results]
            else:
                predictions_for_ai = top_prediction
            
            ai_response = verify_with_ai(image, predictions_for_ai)
            
            # Save record in Excel
            if ai_response:
                save_to_excel(filename, ai_response)
                
            return jsonify({
                "ai_response": ai_response,
                "local_predictions": results,
                "image_filename": filename
            })
        except Exception as e:
            print(f"An error occurred: {e}")
            return jsonify({"error": "An internal server error occurred."}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)