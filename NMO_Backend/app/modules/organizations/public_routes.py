from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.organizations.models import Organization
from app.modules.organizations.schemas import PublicOrganizationRead
from app.shared.exceptions import NotFoundError

router = APIRouter(prefix="/public", tags=["public"])


@router.get("/{organization_slug}", response_model=PublicOrganizationRead)
def get_public_organization(organization_slug: str, db: Session = Depends(get_db)):
    org = db.execute(
        select(Organization).where(Organization.slug == organization_slug.lower())
    ).scalar_one_or_none()
    if not org:
        raise NotFoundError("Organization not found.")
    return PublicOrganizationRead.model_validate(org)