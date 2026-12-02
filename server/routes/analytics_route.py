from fastapi import APIRouter, Request, Depends, HTTPException

from controllers.analytics_controller import get_analytics
from controllers.auth_controller import get_current_user

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/usage-stats")
def usage_stats(
    request: Request,
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )

    return get_analytics(request)