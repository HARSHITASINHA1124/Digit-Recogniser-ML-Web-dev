from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import cv2
import base64

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Load model
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

@app.route("/")
def home():
    return {"message": "Backend is running successfully 🚀"}

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        image_data = data["image"]

        # Decode base64 string → bytes → numpy array
        img_bytes = base64.b64decode(image_data.split(",")[1])
        img_np = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(img_np, cv2.IMREAD_GRAYSCALE)

        # Resize to 28x28 and reshape for model
        img_resized = cv2.resize(img, (28, 28))
        img_flatten = img_resized.reshape(1, -1)

        # Predict
        prediction = model.predict(img_flatten)[0]
        return jsonify({"prediction": int(prediction)})
    
    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(debug=True)
