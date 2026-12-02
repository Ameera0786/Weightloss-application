from fastapi import HTTPException, Request
from controllers.auth_controller import get_current_user
from services.analytics_service import get_usage_statistics

def get_analytics(request: Request):
    current_user = get_current_user(request)

    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )

    return get_usage_statistics()