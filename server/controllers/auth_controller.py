from fastapi import HTTPException, Request
from services.auth_service import register, login

def register_user(username, email, password):
    try:
        user = register(username, email, password)

        return {
            "message": "Account created successfully",
            "user": user
        }

    except ValueError as error:
        raise HTTPException(status_code=409, detail=str(error))

def login_user(request: Request, email, password):
    try:
        user = login(email, password)

        # Store user information in the session
        request.session["user_id"] = user["user_id"]
        request.session["username"] = user["username"]
        request.session["email"] = user["email"]
        request.session["role"] = user["role"]

        return {
            "message": "Login successful",
            "user": user
        }

    except ValueError as error:
        raise HTTPException(status_code=401, detail=str(error))

def get_current_user(request: Request):
    if "user_id" not in request.session:
        raise HTTPException(
            status_code=401,
            detail="Not authenticated"
        )

    return {
        "user_id": request.session["user_id"],
        "username": request.session["username"],
        "email": request.session["email"],
        "role": request.session["role"]
    }

def logout_user(request: Request):
    request.session.clear()

    return {"message": "Logged out successfully"}