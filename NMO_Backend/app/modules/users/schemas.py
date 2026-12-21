from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    full_name: str = Field(min_length=1, max_length=255)


class UserRead(BaseModel):
    id: UUID
    email: EmailStr
    full_name: str
    is_system_admin: bool

    model_config = ConfigDict(from_attributes=True)