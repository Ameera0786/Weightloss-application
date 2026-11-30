from fastapi import HTTPException
from services.workout_service import (add_workout, get_workouts, update_workout, delete_workout)

def create_workout(user_id, workout_name, duration, workout_date, description):
    return add_workout(user_id, workout_name, duration,
        workout_date, description)

def get_user_workouts(user_id):
    return get_workouts(user_id)

def edit_workout(user_id, workout_id, workout_name, duration, workout_date, description):
    result = update_workout(user_id, workout_id, workout_name,
        duration, workout_date, description)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Workout not found"
        )

    return result

def remove_workout(user_id, workout_id):
    deleted = delete_workout(user_id, workout_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Workout not found"
        )

    return {"message": "Workout deleted successfully"}