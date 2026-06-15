from flask import Flask , request , jsonify
from flask_cors import CORS
import joblib
import numpy

app = Flask(__name__)
CORS(app)

model = joblib.load("model.joblib")
vectorizer = joblib.load("vect.joblib")

@app.route("/status")
def status():
    return jsonify({
        "status" : "running"
    }) , 200

@app.route("/predict")
def predict():

    try:

        text = request.args.get("text")
        sample_vector = vectorizer.transform([text])
        output = model.predict(sample_vector)
        confidence_scores = model.predict_proba(sample_vector)
        return jsonify({
            "output": output.tolist(),
            "confidence_scores" : confidence_scores.tolist()
        })

    except Exception as e:
        print("Error: " + e )
        return jsonify({
            "error" : e
        })

if __name__ == "__main__":
    app.run()