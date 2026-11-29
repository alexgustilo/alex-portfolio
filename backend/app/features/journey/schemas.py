from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class JourneyCreate(BaseModel):
    period: str = Field(min_length=1, max_length=100)
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(min_length=1, max_length=2000)
    display_order: int = 0


class JourneyUpdate(BaseModel):
    period: str | None = Field(default=None, min_length=1, max_length=100)
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = Field(default=None, min_length=1, max_length=2000)
    display_order: int | None = None


class JourneyResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    period: str
    title: str
    description: str
    display_order: int = 0
    created_at: datetime
    updated_at: datetime
