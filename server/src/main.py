from fastapi import FastAPI

app = FastAPI(
    title="Weight Loss Tracker API",
    description="API for tracking workouts and weight loss progress",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Weight Loss Tracker API is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }