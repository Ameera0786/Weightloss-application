import os
import mysql.connector
from dotenv import load_dotenv

load_dotenv()

def connect_db():
    cloud_sql_socket = os.getenv("DB_SOCKET")

    if cloud_sql_socket:
        conn = mysql.connector.connect(
            unix_socket=cloud_sql_socket,
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME")
        )
    else:
        conn = mysql.connector.connect(
            host=os.getenv("DB_HOST", "127.0.0.1"),
            port=int(os.getenv("DB_PORT", "3307")),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME")
        )

    return conn