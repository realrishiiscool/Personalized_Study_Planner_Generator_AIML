from database import fetch_one, fetch_all, execute_query
import bcrypt
import random

# =========================
# Users
# =========================
def get_user_by_id(user_id):
    return fetch_one("SELECT id, name, email FROM users WHERE id = %s", (user_id,))

def login_user(email, password):
    user = fetch_one("SELECT id, name, email, password FROM users WHERE email = %s", (email,))
    if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
        return {"id": user["id"], "name": user["name"], "email": user["email"]}
    return None

def signup_user(name, email, password):
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    try:
        execute_query("INSERT INTO users (name, email, password) VALUES (%s, %s, %s)", (name, email, hashed_password))
        user = fetch_one("SELECT id, name, email FROM users WHERE email = %s", (email,))
        return user
    except Exception as e:
        # This could be a duplicate email error, for example
        raise e


# =========================
# DASHBOARD
# =========================
def get_dashboard(user_id):

    today_hours = fetch_one("""
        SELECT IFNULL(SUM(hours),0) AS total
        FROM study_schedule
        WHERE user_id=%s AND study_date=CURDATE()
    """, (user_id,))

    topics_done = fetch_one("""
        SELECT COUNT(*) AS done
        FROM topics t
        JOIN subjects s ON t.subject_id = s.id
        WHERE s.user_id=%s AND t.status='completed'
    """, (user_id,))

    burnout = fetch_one("""
        SELECT risk_level, load_hours
        FROM burnout_log
        WHERE user_id=%s
        ORDER BY study_date DESC LIMIT 1
    """, (user_id,))

    next_exam = fetch_one("""
        SELECT name, exam_date
        FROM subjects
        WHERE user_id=%s
        ORDER BY exam_date ASC LIMIT 1
    """, (user_id,))

    recommendation = fetch_one("""
        SELECT message
        FROM recommendations
        WHERE user_id=%s
        ORDER BY created_at DESC LIMIT 1
    """, (user_id,))

    return {
        "today_hours": today_hours,
        "topics_done": topics_done,
        "burnout": burnout,
        "next_exam": next_exam,
        "recommendation": recommendation
    }


# =========================
# TODAY PLAN
# =========================
def get_today_plan(user_id):
    data = fetch_all("""
        SELECT ss.id, sub.name AS subject,
               t.topic_name,
               ss.start_time,
               ss.hours, ss.status, sub.color
        FROM study_schedule ss
        JOIN subjects sub ON ss.subject_id=sub.id
        JOIN topics t ON ss.topic_id=t.id
        WHERE ss.user_id=%s AND ss.study_date=CURDATE()
        ORDER BY ss.start_time
    """, (user_id,))

    # convert timedelta -> string (FIX JSON ERROR)
    for row in data:
        row["start_time"] = str(row["start_time"])

    return data

# =========================
# UPCOMING EXAMS
# =========================
def get_upcoming_exams(user_id):
    return fetch_all("""
        SELECT id, name, exam_date, color
        FROM subjects
        WHERE user_id=%s
        ORDER BY exam_date ASC
    """, (user_id,))


# =========================
# SUBJECTS (cards + progress)
# =========================
def get_subjects(user_id):
    return fetch_all("""
        SELECT s.id, s.name, s.exam_date, s.difficulty, s.color,
        (
            SELECT COUNT(*) FROM topics t
            WHERE t.subject_id=s.id AND t.status='completed'
        ) AS completed,
        (
            SELECT COUNT(*) FROM topics t
            WHERE t.subject_id=s.id
        ) AS total
        FROM subjects s
        WHERE s.user_id=%s
    """, (user_id,))


def add_subject(user_id, name, difficulty, exam_date, topics):
    color = "#" + ''.join([random.choice('0123456789abcdef') for _ in range(6)])
    subject_id = execute_query(
        "INSERT INTO subjects (user_id, name, difficulty, exam_date, color) VALUES (%s, %s, %s, %s, %s)",
        (user_id, name, difficulty, exam_date, color),
        fetch="lastrowid"
    )
    for topic in topics:
        execute_query(
            "INSERT INTO topics (subject_id, topic_name) VALUES (%s, %s)",
            (subject_id, topic)
        )


# =========================
# CALENDAR (by date)
# =========================
def get_calendar_by_date(user_id, date):
    return fetch_all("""
        SELECT ss.id, sub.name AS subject,
               t.topic_name, ss.start_time,
               ss.hours, ss.status, sub.color
        FROM study_schedule ss
        JOIN subjects sub ON ss.subject_id=sub.id
        JOIN topics t ON ss.topic_id=t.id
        WHERE ss.user_id=%s AND ss.study_date=%s
        ORDER BY ss.start_time
    """, (user_id, date))


# =========================
# PROGRESS PAGE
# =========================
def get_progress(user_id):
    return fetch_all("""
        SELECT s.name,
        SUM(CASE WHEN t.status='completed' THEN 1 ELSE 0 END) AS completed,
        COUNT(t.id) AS total
        FROM subjects s
        LEFT JOIN topics t ON s.id=t.subject_id
        WHERE s.user_id=%s
        GROUP BY s.id
    """, (user_id,))


# =========================
# MARK COMPLETE / MISSED
# =========================
def mark_topic_complete(topic_id):
    execute_query("""
        UPDATE topics SET status='completed'
        WHERE id=%s
    """, (topic_id,))


def mark_topic_missed(topic_id):
    execute_query("""
        UPDATE topics SET status='missed'
        WHERE id=%s
    """, (topic_id,))


# =========================
# SETTINGS
# =========================
def get_settings(user_id):
    return fetch_one("""
        SELECT name,email,daily_goal_hours
        FROM users
        WHERE id=%s
    """, (user_id,))


def update_settings(user_id, name, email, hours):
    execute_query("""
        UPDATE users
        SET name=%s, email=%s, daily_goal_hours=%s
        WHERE id=%s
    """, (name, email, hours, user_id))