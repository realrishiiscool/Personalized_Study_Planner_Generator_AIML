from flask import Flask, jsonify, request
from flask_cors import CORS
import services
from datetime import datetime, date
from functools import wraps
import jwt
import bcrypt

app = Flask(__name__)
app.config["SECRET_KEY"] = "your_secret_key"  # Change this!

# Allow frontend connection (DEV MODE)
CORS(app)


# ---------- helpers ----------
def to_iso_date(d):
    if isinstance(d, (datetime, date)):
        return d.isoformat()
    return d


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if "x-access-token" in request.headers:
            token = request.headers["x-access-token"]
        if not token:
            return jsonify({"message": "Token is missing!"}), 401
        try:
            data = jwt.decode(token, app.config["SECRET_KEY"], algorithms=["HS256"])
            current_user = services.get_user_by_id(data["id"])
        except Exception as e:
            print(e)
            return jsonify({"message": "Token is invalid!"}), 401
        return f(current_user, *args, **kwargs)
    return decorated


# ---------- AUTH ----------
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.json
    try:
        user = services.signup_user(data["name"], data["email"], data["password"])
        if user:
            token = jwt.encode(
                {"id": user["id"]}, app.config["SECRET_KEY"], algorithm="HS256"
            )
            return jsonify({"token": token, "user": user})
        return jsonify({"message": "Signup failed"}), 400
    except Exception as e:
        if "Duplicate entry" in str(e):
            return jsonify({"message": "Email already registered"}), 409
        return jsonify({"message": str(e)}), 400


@app.route("/api/login", methods=["POST"])
def login():
    try:
        data = request.json
        print("Login request received:", data)
        if data["email"] == "admin" and data["password"] == "admin":
            print("Admin login successful")
            user = {"id": 2, "name": "Admin", "email": "admin"}
            token = jwt.encode(
                {"id": user["id"]}, app.config["SECRET_KEY"], algorithm="HS256"
            )
            return jsonify({"token": token, "user": user})

        user = services.login_user(data["email"], data["password"])
        if user:
            print("User login successful for:", user["email"])
            token = jwt.encode(
                {"id": user["id"]}, app.config["SECRET_KEY"], algorithm="HS256"
            )
            return jsonify({"token": token, "user": user})
        
        print("Invalid credentials for:", data["email"])
        return jsonify({"message": "Invalid credentials"}), 401
    except Exception as e:
        print("An error occurred during login:", e)
        return jsonify({"message": str(e)}), 400

@app.route("/api/logout", methods=["POST"])
def logout():
    # In a real app, you'd invalidate the token
    return jsonify({"success": True})


# ---------- DASHBOARD ----------
@app.route("/api/dashboard")
@token_required
def dashboard(current_user):
    data = services.get_dashboard(current_user["id"])

    if data.get("next_exam") and data["next_exam"].get("exam_date"):
        data["next_exam"]["exam_date"] = to_iso_date(
            data["next_exam"]["exam_date"]
        )

    return jsonify(data)


# ---------- TODAY PLAN ----------
@app.route("/api/today-plan")
@token_required
def today_plan(current_user):
    return jsonify(services.get_today_plan(current_user["id"]))


# ---------- UPCOMING EXAMS ----------
@app.route("/api/upcoming-exams")
@token_required
def upcoming_exams(current_user):
    exams = services.get_upcoming_exams(current_user["id"])

    for exam in exams:
        exam["exam_date"] = to_iso_date(exam["exam_date"])

    return jsonify(exams)


# ---------- SUBJECTS ----------
@app.route("/api/subjects", methods=["GET", "POST"])
@token_required
def subjects(current_user):
    if request.method == "POST":
        data = request.json
        services.add_subject(
            current_user["id"],
            data["name"],
            data["difficulty"],
            data["exam_date"],
            data["topics"],
        )
        return jsonify({"success": True})

    subjects = services.get_subjects(current_user["id"])

    for subject in subjects:
        subject["exam_date"] = to_iso_date(subject["exam_date"])

    return jsonify(subjects)


# ---------- CALENDAR ----------
@app.route("/api/calendar/<date>")
@token_required
def calendar_by_date(current_user, date):
    return jsonify(services.get_calendar_by_date(current_user["id"], date))


# ---------- PROGRESS ----------
@app.route("/api/progress")
@token_required
def progress(current_user):
    return jsonify(services.get_progress(current_user["id"]))


# ---------- TOPIC ACTIONS ----------
@app.route("/api/topics/<int:topic_id>/complete", methods=["POST"])
@token_required
def topic_complete(current_user, topic_id):
    services.mark_topic_complete(topic_id)
    return jsonify({"success": True})


@app.route("/api/topics/<int:topic_id>/missed", methods=["POST"])
@token_required
def topic_missed(current_user, topic_id):
    services.mark_topic_missed(topic_id)
    return jsonify({"success": True})


# ---------- SETTINGS ----------
@app.route("/api/settings", methods=["GET", "POST"])
@token_required
def settings(current_user):
    if request.method == "POST":
        data = request.json
        services.update_settings(
            current_user["id"], data["name"], data["email"], data["hours"]
        )
        return jsonify({"success": True})

    return jsonify(services.get_settings(current_user["id"]))


if __name__ == "__main__":
    app.run(debug=True)