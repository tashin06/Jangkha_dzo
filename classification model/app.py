from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
from io import BytesIO
from PIL import Image
import numpy as np

app = Flask(__name__)
CORS(app)

def dummy_model_predict(image_array, target):
    # Fake model: compares target and returns random high score if correct
    import random
    return random.uniform(0.85, 0.99) if target == "Ka" else random.uniform(0.3, 0.7)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    image_data = data['imageData']
    target = data['target']

    # Decode base64 image
    image = Image.open(BytesIO(base64.b64decode(image_data.split(',')[1])))
    image_array = np.array(image)

    # Simulated prediction
    confidence = dummy_model_predict(image_array, target)

    return jsonify({ "confidence": round(confidence, 2) })

if __name__ == '__main__':
    app.run(debug=True)
