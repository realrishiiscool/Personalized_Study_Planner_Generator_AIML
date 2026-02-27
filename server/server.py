from flask import Flask, jsonify, request
from flask_cors import CORS
import services
from datetime import datetime, date

app = Flask(__name__)

# Allow frontend connection (DEV MODE)
CORS(app)


# ---------- helpers ----------
def to_iso_date(d):
    if isinstance(d, (datetime, date)):
        return d.isoformat()
    return d


# ---------- DASHBOARD ----------
@app.route("/api/dashboard")
def dashboard():
    data = services.get_dashboard()

    if data.get("next_exam") and data["next_exam"].get("exam_date"):
        data["next_exam"]["exam_date"] = to_iso_date(
            data["next_exam"]["exam_date"]
        )

    return jsonify(data)


# ---------- TODAY PLAN ----------
@app.route("/api/today-plan")
def today_plan():
    return jsonify(services.get_today_plan())


# ---------- UPCOMING EXAMS ----------
@app.route("/api/upcoming-exams")
def upcoming_exams():
    exams = services.get_upcoming_exams()

    for exam in exams:
        exam["exam_date"] = to_iso_date(exam["exam_date"])

    return jsonify(exams)


# ---------- SUBJECTS ----------
@app.route("/api/subjects", methods=["GET", "POST"])
def subjects():
    if request.method == "POST":
        data = request.json
        services.add_subject(
            data["name"],
            data["difficulty"],
            data["exam_date"],
            data["topics"]
        )
        return jsonify({"success": True})

    subjects = services.get_subjects()

    for subject in subjects:
        subject["exam_date"] = to_iso_date(subject["exam_date"])

    return jsonify(subjects)


# ---------- CALENDAR ----------
@app.route("/api/calendar/<date>")
def calendar_by_date(date):
    return jsonify(services.get_calendar_by_date(1, date))


# ---------- PROGRESS ----------
@app.route("/api/progress")
def progress():
    return jsonify(services.get_progress())


# ---------- TOPIC ACTIONS ----------
@app.route("/api/topics/<int:topic_id>/complete", methods=["POST"])
def topic_complete(topic_id):
    services.mark_topic_complete(topic_id)
    return jsonify({"success": True})


@app.route("/api/topics/<int:topic_id>/missed", methods=["POST"])
def topic_missed(topic_id):
    services.mark_topic_missed(topic_id)
    return jsonify({"success": True})


# ---------- SETTINGS ----------
@app.route("/api/settings", methods=["GET", "POST"])
def settings():
    if request.method == "POST":
        data = request.json
        services.update_settings(
            1,
            data["name"],
            data["email"],
            data["hours"]
        )
        return jsonify({"success": True})

    return jsonify(services.get_settings())


# ---------- RUN ----------
if __name__ == "__main__":
    app.run(debug=True)