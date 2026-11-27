from services.weight_service import (add_weight, get_weights, update_weight, delete_weight)
from fastapi import HTTPException

def create_weight(user_id, weight, entry_date):
    return add_weight(user_id, weight, entry_date)

def get_user_weights(user_id):
    return get_weights(user_id)

def edit_weight(user_id, entry_id, weight, entry_date):
    result = update_weight(user_id, entry_id, weight, entry_date)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Weight entry not found"
        )

    return result

def remove_weight(user_id, entry_id):
    deleted = delete_weight(user_id, entry_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Weight entry not found"
        )

    return {"message": "Weight entry deleted successfully"}