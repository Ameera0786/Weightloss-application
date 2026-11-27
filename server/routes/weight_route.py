from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from datetime import date
from controllers.weight_controller import (create_weight, get_user_weights, edit_weight, remove_weight)
from controllers.auth_controller import get_current_user

router = APIRouter(prefix="/weight", tags=["Weight"])

class WeightRequest(BaseModel):
    weight: float = Field(gt=0, le=999.99)
    entry_date: date

@router.post("/")
def add_weight_entry(request: WeightRequest, current_user: dict = Depends(get_current_user)):
    return create_weight(
        user_id=current_user["user_id"],
        weight=request.weight,
        entry_date=request.entry_date
    )

@router.get("/")
def view_weight_entries(current_user: dict = Depends(get_current_user)):
    return get_user_weights(
        user_id=current_user["user_id"]
    )

@router.put("/{entry_id}")
def update_weight_entry(entry_id: int, request: WeightRequest, current_user: dict = Depends(get_current_user)):
    return edit_weight(
        user_id=current_user["user_id"],
        entry_id=entry_id,
        weight=request.weight,
        entry_date=request.entry_date
    )

@router.delete("/{entry_id}")
def delete_weight_entry(entry_id: int, current_user: dict = Depends(get_current_user)):
    return remove_weight(
        user_id=current_user["user_id"],
        entry_id=entry_id
    )