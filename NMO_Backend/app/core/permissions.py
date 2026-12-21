from typing import Annotated, Optional
from uuid import UUID

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import JWTError, decode_token
from app.shared.exceptions import ForbiddenError, UnauthorizedError

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login", auto_error=False)


def get_current_user(
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    from app.modules.users.models import User

    if not token:
        raise UnauthorizedError("Missing authentication token.")
    try:
        payload = decode_token(token)
        user_id = payload.get("sub")
        if not user_id:
            raise UnauthorizedError("Invalid token payload.")
    except JWTError:
        raise UnauthorizedError("Invalid or expired token.")

    user = db.execute(select(User).where(User.id == UUID(user_id))).scalar_one_or_none()
    if not user or not user.is_active:
        raise UnauthorizedError("User no longer exists or is disabled.")
    return user


def require_system_admin(current_user=Depends(get_current_user)):
    if not current_user.is_system_admin:
        raise ForbiddenError("System administrator access required.")
    return current_user