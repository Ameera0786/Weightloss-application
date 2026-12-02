import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from routes.auth_route import router as auth_router
from routes.weight_route import router as weight_router
from routes.workout_route import router as workout_router

from routes.analytics_route import router as analytics_router
from src.usage_middleware import usage_tracking_middleware

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

app = FastAPI(
    title="Weight Loss Tracker API",
    description="API for tracking weight loss progress",
    version="1.0.0"
)

app.middleware("http")(usage_tracking_middleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "https://weightloss-frontend-795072539135.us-central1.run.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(
    SessionMiddleware,
    secret_key=os.getenv("SESSION_SECRET_KEY"),
    max_age=3600,
    same_site="none",
    https_only=True
)

app.include_router(auth_router)
app.include_router(weight_router)
app.include_router(workout_router)
app.include_router(analytics_router)

@app.get("/")
def home():
    return {"message": "Weight Loss Tracker API is running!"}