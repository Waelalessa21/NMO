from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.permissions import get_current_user
from app.modules.auth.schemas import AuthResponse, LoginRequest, RegisterRequest, TokenResponse
from app.modules.auth.service import login_user, register_user
from app.modules.users.schemas import UserCreate, UserRead

router = APIRouter(prefix="/auth", tags=["auth"])


def _auth_response(user, token: dict) -> AuthResponse:
    return AuthResponse(
        user=UserRead.model_validate(user),
        token=TokenResponse(**token),
    )


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    user, token = register_user(db, UserCreate.model_validate(payload))
    return _auth_response(user, token)


@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user, token = login_user(db, payload.email, payload.password)
    return _auth_response(user, token)


@router.get("/me", response_model=UserRead)
def me(current_user=Depends(get_current_user)):
    return UserRead.model_validate(current_user)