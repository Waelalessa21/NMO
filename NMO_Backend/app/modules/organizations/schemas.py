from uuid import UUID

from pydantic import BaseModel, ConfigDict


class PublicOrganizationRead(BaseModel):
    id: UUID
    name: str
    slug: str

    model_config = ConfigDict(from_attributes=True)