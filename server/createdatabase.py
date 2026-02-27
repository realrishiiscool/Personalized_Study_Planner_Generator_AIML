import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="1234"
)

cursor = conn.cursor()

# -----------------------
# CREATE DATABASE
# -----------------------
cursor.execute("DROP DATABASE IF EXISTS study_planner")
cursor.execute("CREATE DATABASE study_planner")
cursor.execute("USE study_planner")

# -----------------------
# USERS
# -----------------------
cursor.execute("""
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    daily_goal_hours INT
)
""")

# -----------------------
# SUBJECTS
# -----------------------
cursor.execute("""
CREATE TABLE subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100),
    difficulty INT,
    exam_date DATE,
    color VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id)
)
""")

# -----------------------
# TOPICS
# -----------------------
cursor.execute("""
CREATE TABLE topics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subject_id INT,
    topic_name VARCHAR(150),
    status ENUM('pending','completed','missed') DEFAULT 'pending',
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
)
""")

# -----------------------
# STUDY SCHEDULE (calendar)
# -----------------------
cursor.execute("""
CREATE TABLE study_schedule (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    subject_id INT,
    topic_id INT,
    study_date DATE,
    start_time TIME,
    hours FLOAT,
    status ENUM('pending','completed','missed') DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (subject_id) REFERENCES subjects(id),
    FOREIGN KEY (topic_id) REFERENCES topics(id)
)
""")

# -----------------------
# AI RECOMMENDATIONS
# -----------------------
cursor.execute("""
CREATE TABLE recommendations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    message VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
)
""")

# -----------------------
# BURNOUT TRACKING
# -----------------------
cursor.execute("""
CREATE TABLE burnout_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    study_date DATE,
    load_hours FLOAT,
    risk_level ENUM('LOW','MEDIUM','HIGH'),
    FOREIGN KEY (user_id) REFERENCES users(id)
)
""")

# ======================
# INSERT DUMMY DATA
# ======================

# USER
cursor.execute("""
INSERT INTO users (name,email,daily_goal_hours)
VALUES ('Alex Johnson','alex@university.edu',5)
""")

# SUBJECTS
cursor.execute("""
INSERT INTO subjects (user_id,name,difficulty,exam_date,color) VALUES
(1,'Mathematics',4,'2026-03-15','blue'),
(1,'Physics',3,'2026-03-18','green'),
(1,'Computer Science',2,'2026-03-22','purple'),
(1,'Chemistry',3,'2026-03-25','orange')
""")

# TOPICS
cursor.execute("""
INSERT INTO topics (subject_id,topic_name,status) VALUES
(1,'Linear Algebra','completed'),
(1,'Calculus II','completed'),
(1,'Probability','pending'),
(2,'Thermodynamics','completed'),
(2,'Optics','pending'),
(3,'Data Structures','completed'),
(3,'Algorithms','completed'),
(3,'Networking','pending'),
(4,'Organic Chemistry','pending'),
(4,'Inorganic Chemistry','completed')
""")

# STUDY PLAN (today sample)
cursor.execute("""
INSERT INTO study_schedule
(user_id,subject_id,topic_id,study_date,start_time,hours,status)
VALUES
(1,1,3,'2026-02-27','09:00:00',1.5,'pending'),
(1,2,5,'2026-02-27','11:00:00',1.0,'pending'),
(1,3,8,'2026-02-27','14:00:00',1.0,'completed'),
(1,4,9,'2026-02-27','16:00:00',1.5,'pending')
""")

# RECOMMENDATION
cursor.execute("""
INSERT INTO recommendations (user_id,message)
VALUES (1,'Take a short break after next session')
""")

# BURNOUT
cursor.execute("""
INSERT INTO burnout_log (user_id,study_date,load_hours,risk_level)
VALUES (1,'2026-02-27',3.5,'MEDIUM')
""")

conn.commit()
conn.close()

print("Database created with dummy data 👍")