import os
from locust import HttpUser, task, between

class WeightLossUser(HttpUser):
    wait_time = between(1, 3)

    def on_start(self):
        # Log in when each simulated user starts
        response = self.client.post(
            "/auth/login",
            json={
                "email": os.getenv("LOCUST_EMAIL"),
                "password": os.getenv("LOCUST_PASSWORD")
            }
        )

        if response.status_code != 200:
            print(f"Login failed: {response.status_code} - {response.text}")

    @task(3)
    def get_weight_entries(self):
        self.client.get("/weight/")

    @task(3)
    def get_workouts(self):
        self.client.get("/workouts/")

    @task(1)
    def check_login(self):
        self.client.get("/auth/me")