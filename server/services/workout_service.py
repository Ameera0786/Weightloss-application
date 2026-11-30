from src.database import connect_db

def add_workout(user_id, workout_name, duration, workout_date, description):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            INSERT INTO workouts
            (user_id, workout_name, duration, workout_date, description)
            VALUES (%s, %s, %s, %s, %s)
            """, (user_id, workout_name, duration, workout_date, description)
        )

        conn.commit()
        workout_id = cursor.lastrowid

        cursor.execute(
            """
            SELECT workout_id, workout_name, duration, workout_date, description
            FROM workouts
            WHERE workout_id = %s AND user_id = %s
            """, (workout_id, user_id)
        )

        return cursor.fetchone()

    finally:
        cursor.close()
        conn.close()

def get_workouts(user_id):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT workout_id, workout_name, duration, workout_date, description
            FROM workouts
            WHERE user_id = %s
            ORDER BY workout_date DESC
            """, (user_id,)
        )

        return cursor.fetchall()

    finally:
        cursor.close()
        conn.close()

def update_workout(user_id, workout_id, workout_name, duration, workout_date, description):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT workout_id
            FROM workouts
            WHERE workout_id = %s AND user_id = %s
            """, (workout_id, user_id)
        )

        if cursor.fetchone() is None:
            return None

        cursor.execute(
            """
            UPDATE workouts
            SET workout_name = %s,
                duration = %s,
                workout_date = %s,
                description = %s
            WHERE workout_id = %s AND user_id = %s
            """, (workout_name, duration, workout_date, description, workout_id, user_id)
        )

        conn.commit()

        cursor.execute(
            """
            SELECT workout_id, workout_name, duration, workout_date, description
            FROM workouts
            WHERE workout_id = %s AND user_id = %s
            """, (workout_id, user_id)
        )

        return cursor.fetchone()

    finally:
        cursor.close()
        conn.close()

def delete_workout(user_id, workout_id):
    conn = connect_db()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            DELETE FROM workouts
            WHERE workout_id = %s AND user_id = %s
            """,
            (workout_id, user_id)
        )

        conn.commit()
        return cursor.rowcount > 0

    finally:
        cursor.close()
        conn.close()