import mysql.connector
from database import get_connection
import bcrypt

TABLES = {}

TABLES['users'] = (
    "CREATE TABLE `users` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `name` varchar(255) NOT NULL,"
    "  `email` varchar(255) NOT NULL UNIQUE,"
    "  `password` varchar(255) NOT NULL,"
    "  `daily_goal_hours` int(11) NOT NULL,"
    "  PRIMARY KEY (`id`)"
    ") ENGINE=InnoDB")

TABLES['subjects'] = (
    "CREATE TABLE `subjects` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `user_id` int(11) NOT NULL,"
    "  `name` varchar(255) NOT NULL,"
    "  `exam_date` date NOT NULL,"
    "  `difficulty` int(11) NOT NULL,"
    "  `color` varchar(7) NOT NULL,"
    "  PRIMARY KEY (`id`),"
    "  KEY `user_id` (`user_id`),"
    "  CONSTRAINT `subjects_ibfk_1` FOREIGN KEY (`user_id`) "
    "     REFERENCES `users` (`id`) ON DELETE CASCADE"
    ") ENGINE=InnoDB")

TABLES['topics'] = (
    "CREATE TABLE `topics` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `subject_id` int(11) NOT NULL,"
    "  `topic_name` varchar(255) NOT NULL,"
    "  `status` varchar(50) NOT NULL DEFAULT 'pending',"
    "  PRIMARY KEY (`id`),"
    "  KEY `subject_id` (`subject_id`),"
    "  CONSTRAINT `topics_ibfk_1` FOREIGN KEY (`subject_id`) "
    "     REFERENCES `subjects` (`id`) ON DELETE CASCADE"
    ") ENGINE=InnoDB")

TABLES['study_schedule'] = (
    "CREATE TABLE `study_schedule` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `user_id` int(11) NOT NULL,"
    "  `subject_id` int(11) NOT NULL,"
    "  `topic_id` int(11) NOT NULL,"
    "  `study_date` date NOT NULL,"
    "  `start_time` time NOT NULL,"
    "  `hours` decimal(4,2) NOT NULL,"
    "  `status` varchar(50) NOT NULL,"
    "  PRIMARY KEY (`id`),"
    "  KEY `user_id` (`user_id`),"
    "  KEY `subject_id` (`subject_id`),"
    "  KEY `topic_id` (`topic_id`),"
    "  CONSTRAINT `study_schedule_ibfk_1` FOREIGN KEY (`user_id`) "
    "     REFERENCES `users` (`id`) ON DELETE CASCADE,"
    "  CONSTRAINT `study_schedule_ibfk_2` FOREIGN KEY (`subject_id`) "
    "     REFERENCES `subjects` (`id`) ON DELETE CASCADE,"
    "  CONSTRAINT `study_schedule_ibfk_3` FOREIGN KEY (`topic_id`) "
    "     REFERENCES `topics` (`id`) ON DELETE CASCADE"
    ") ENGINE=InnoDB")

TABLES['burnout_log'] = (
    "CREATE TABLE `burnout_log` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `user_id` int(11) NOT NULL,"
    "  `study_date` date NOT NULL,"
    "  `risk_level` varchar(50) NOT NULL,"
    "  `load_hours` decimal(4,2) NOT NULL,"
    "  PRIMARY KEY (`id`),"
    "  KEY `user_id` (`user_id`),"
    "  CONSTRAINT `burnout_log_ibfk_1` FOREIGN KEY (`user_id`) "
    "     REFERENCES `users` (`id`) ON DELETE CASCADE"
    ") ENGINE=InnoDB")

TABLES['recommendations'] = (
    "CREATE TABLE `recommendations` ("
    "  `id` int(11) NOT NULL AUTO_INCREMENT,"
    "  `user_id` int(11) NOT NULL,"
    "  `message` text NOT NULL,"
    "  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,"
    "  PRIMARY KEY (`id`),"
    "  KEY `user_id` (`user_id`),"
    "  CONSTRAINT `recommendations_ibfk_1` FOREIGN KEY (`user_id`) "
    "     REFERENCES `users` (`id`) ON DELETE CASCADE"
    ") ENGINE=InnoDB")


def create_database():
    try:
        conn = get_connection()
        cursor = conn.cursor()
        conn.database = "study_planner"
        print("Using database 'study_planner'")
    except mysql.connector.Error as err:
        print(f"Database 'study_planner' does not exist.")
        # By default, the connection is to the 'study_planner' db.
        # If it doesn't exist, we can't do much. Assume it exists but is empty.
        # The user should have created it.
        # Let's assume the DB exists and try to create tables.
        pass

    conn = get_connection()
    cursor = conn.cursor()

    for table_name in TABLES:
        table_description = TABLES[table_name]
        try:
            print(f"Creating table {table_name}: ", end='')
            cursor.execute(table_description)
            print("OK")
        except mysql.connector.Error as err:
            if err.errno == 1050: # Table already exists
                print("already exists.")
            else:
                print(err.msg)
    
    # Add password column to users table if it doesn't exist
    try:
        print("Altering users table to add password column: ", end='')
        cursor.execute("ALTER TABLE users ADD COLUMN password VARCHAR(255) NOT NULL")
        print("OK")
    except mysql.connector.Error as err:
        if err.errno == 1060: # Duplicate column name
            print("already exists.")
        else:
            print(err.msg)

    # Add UNIQUE constraint to email column in users table if it doesn't exist
    try:
        print("Altering users table to add UNIQUE constraint to email column: ", end='')
        cursor.execute("ALTER TABLE users ADD UNIQUE (email)")
        print("OK")
    except mysql.connector.Error as err:
        if err.errno == 1061: # Duplicate key name
            print("already exists.")
        else:
            print(err.msg)


    # Insert a dummy user
    try:
        print("Inserting dummy user: ", end='')
        hashed_password = bcrypt.hashpw("password".encode('utf-8'), bcrypt.gensalt())
        cursor.execute("INSERT INTO users (id, name, email, password, daily_goal_hours) VALUES (1, 'Alex', 'alex@example.com', %s, 5) ON DUPLICATE KEY UPDATE name='Alex', password=%s", (hashed_password, hashed_password))
        
        admin_hashed_password = bcrypt.hashpw("admin".encode('utf-8'), bcrypt.gensalt())
        cursor.execute("INSERT INTO users (id, name, email, password, daily_goal_hours) VALUES (2, 'Admin', 'admin', %s, 5) ON DUPLICATE KEY UPDATE name='Admin', password=%s", (admin_hashed_password, admin_hashed_password))
        
        conn.commit()
        print("OK")
    except mysql.connector.Error as err:
        print(err.msg)


    cursor.close()
    conn.close()


if __name__ == '__main__':
    create_database()
