from fastapi import APIRouter, Request
from pydantic import BaseModel, Field
from controllers.auth_controller import (register_user, login_user, get_current_user, logout_user)

router = APIRouter(prefix="/auth", tags=["Authentication"])

class RegisterRequest(BaseModel):
    username: str = Field(min_length=2, max_length=50)
    email: str = Field(min_length=5, max_length=255)
    password: str = Field(min_length=8)

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("/register")
def register(request: RegisterRequest):
    return register_user(
        username=request.username,
        email=request.email,
        password=request.password
    )

@router.post("/login")
def login(data: LoginRequest, request: Request):
    return login_user(
        request=request,
        email=data.email,
        password=data.password
    )

@router.get("/me")
def current_user(request: Request):
    return get_current_user(request)

@router.post("/logout")
def logout(request: Request):
    return logout_user(request)
