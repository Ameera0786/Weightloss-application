
from pwdlib import PasswordHash
from src.database import connect_db

password_hash = PasswordHash.recommended()

def register(username, email, password):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute("SELECT user_id FROM users WHERE email = %s", (email,))

        if cursor.fetchone():
            raise ValueError("Email is already registered")

        hashed_password = password_hash.hash(password)

        cursor.execute(
            """
            INSERT INTO users (username, email, password_hash)
            VALUES (%s, %s, %s)
            """, (username, email, hashed_password)
        )

        conn.commit()

        return {
            "user_id": cursor.lastrowid,
            "username": username,
            "email": email,
            "role": "user"
        }

    finally:
        cursor.close()
        conn.close()

def login(email, password):
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT user_id, username, email, password_hash, role
            FROM users
            WHERE email = %s
            """, (email,)
        )

        user = cursor.fetchone()

        if not user or not password_hash.verify(
            password, user["password_hash"]
        ):
            raise ValueError("Invalid email or password")

        return {
            "user_id": user["user_id"],
            "username": user["username"],
            "email": user["email"],
            "role": user["role"]
        }

    finally:
        cursor.close()
        conn.close()