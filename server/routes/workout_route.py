from datetime import date
from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from controllers.workout_controller import (create_workout, get_user_workouts, edit_workout, remove_workout)
from controllers.auth_controller import get_current_user

router = APIRouter(prefix="/workouts", tags=["Workouts"])

class WorkoutRequest(BaseModel):
    workout_name: str = Field(min_length=1, max_length=100)
    duration: int = Field(gt=0)
    workout_date: date
    description: str | None = None

@router.post("/")
def add_workout_entry(request: WorkoutRequest, current_user: dict = Depends(get_current_user)):
    return create_workout(
        user_id=current_user["user_id"],
        workout_name=request.workout_name,
        duration=request.duration,
        workout_date=request.workout_date,
        description=request.description
    )

@router.get("/")
def view_workout_entries(current_user: dict = Depends(get_current_user)):
    return get_user_workouts(user_id=current_user["user_id"])

@router.put("/{workout_id}")
def update_workout_entry(workout_id: int, request: WorkoutRequest, current_user: dict = Depends(get_current_user)):
    return edit_workout(
        user_id=current_user["user_id"],
        workout_id=workout_id,
        workout_name=request.workout_name,
        duration=request.duration,
        workout_date=request.workout_date,
        description=request.description
    )

@router.delete("/{workout_id}")
def delete_workout_entry(workout_id: int, current_user: dict = Depends(get_current_user)):
    return remove_workout(user_id=current_user["user_id"], workout_id=workout_id)