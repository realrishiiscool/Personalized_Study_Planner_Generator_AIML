from flask import Flask, jsonify
import random

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({"status": True, "message": "Server running"})

# dummy API → always true
@app.route("/api/status")
def status():
    return jsonify({"success": True})

# dummy API → random number
@app.route("/api/random")
def random_number():
    return jsonify({"number": random.randint(1, 100)})

if __name__ == "__main__":
    app.run(debug=True)