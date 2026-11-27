from src.database import connect_db

def add_weight(user_id, weight, entry_date):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            INSERT INTO weight_entries (user_id, weight, entry_date)
            VALUES (%s, %s, %s)
            """, (user_id, weight, entry_date)
        )

        conn.commit()
        entry_id = cursor.lastrowid

        cursor.execute(
            """
            SELECT entry_id, weight, entry_date
            FROM weight_entries
            WHERE entry_id = %s AND user_id = %s
            """, (entry_id, user_id)
        )

        return cursor.fetchone()

    finally:
        cursor.close()
        conn.close()

def get_weights(user_id):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT entry_id, weight, entry_date
            FROM weight_entries
            WHERE user_id = %s
            ORDER BY entry_date ASC
            """, (user_id,)
        )

        return cursor.fetchall()

    finally:
        cursor.close()
        conn.close()

def update_weight(user_id, entry_id, weight, entry_date):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT entry_id
            FROM weight_entries
            WHERE entry_id = %s AND user_id = %s
            """, (entry_id, user_id)
        )

        if cursor.fetchone() is None:
            return None

        cursor.execute(
            """
            UPDATE weight_entries
            SET weight = %s, entry_date = %s
            WHERE entry_id = %s AND user_id = %s
            """, (weight, entry_date, entry_id, user_id)
        )

        conn.commit()

        cursor.execute(
            """
            SELECT entry_id, weight, entry_date
            FROM weight_entries
            WHERE entry_id = %s AND user_id = %s
            """, (entry_id, user_id)
        )

        return cursor.fetchone()

    finally:
        cursor.close()
        conn.close()

def delete_weight(user_id, entry_id):
    conn = connect_db()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            DELETE FROM weight_entries
            WHERE entry_id = %s AND user_id = %s
            """, (entry_id, user_id)
        )

        conn.commit()

        return cursor.rowcount > 0

    finally:
        cursor.close()
        conn.close()