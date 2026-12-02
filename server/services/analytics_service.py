from src.database import connect_db

def record_endpoint_usage(endpoint, method, status_code, response_time_ms):
    conn = connect_db()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO endpoint_usage
            (endpoint, method, status_code, response_time_ms)
            VALUES (%s, %s, %s, %s)
            """,
            (endpoint, method, status_code, response_time_ms)
        )

        conn.commit()

    finally:
        cursor.close()
        conn.close()

def get_usage_statistics():
    conn = connect_db()
    cursor = conn.cursor(dictionary=True)

    try:
        cursor.execute(
            """
            SELECT
                endpoint,
                method,
                COUNT(*) AS request_count,
                SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END)
                    AS error_count,
                ROUND(AVG(response_time_ms), 2)
                    AS average_response_time_ms
            FROM endpoint_usage
            GROUP BY endpoint, method
            ORDER BY request_count DESC
            """
        )

        endpoint_stats = cursor.fetchall()

        cursor.execute(
            """
            SELECT
                COUNT(*) AS total_requests,
                SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END)
                    AS total_errors
            FROM endpoint_usage
            """
        )

        totals = cursor.fetchone()

        return {
            "total_requests": totals["total_requests"],
            "total_errors": totals["total_errors"],
            "endpoints": endpoint_stats
        }

    finally:
        cursor.close()
        conn.close()