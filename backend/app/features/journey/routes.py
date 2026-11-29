from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Response, status

from app.dependencies.auth import get_current_admin
from app.features.journey.schemas import (
    JourneyCreate,
    JourneyResponse,
    JourneyUpdate,
)
from app.features.journey.service import (
    create_journey_entry,
    delete_journey_entry,
    get_all_journey_entries,
    get_journey_entry_by_id,
    update_journey_entry,
)


router = APIRouter(prefix="/journey", tags=["Journey"])


@router.get("/", response_model=list[JourneyResponse])
def read_journey_entries():
    return get_all_journey_entries()


@router.get("/{journey_id}", response_model=JourneyResponse)
def read_journey_entry(journey_id: UUID):
    entry = get_journey_entry_by_id(journey_id)

    if entry is None:
        raise HTTPException(
            status_code=404,
            detail="Journey entry not found.",
        )

    return entry


@router.post(
    "/",
    response_model=JourneyResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_journey_route(
    payload: JourneyCreate,
    _admin=Depends(get_current_admin),
):
    return create_journey_entry(payload.model_dump(mode="json"))


@router.patch("/{journey_id}", response_model=JourneyResponse)
def update_journey_route(
    journey_id: UUID,
    payload: JourneyUpdate,
    _admin=Depends(get_current_admin),
):
    data = payload.model_dump(exclude_unset=True, mode="json")

    if not data:
        raise HTTPException(
            status_code=400,
            detail="No fields to update.",
        )

    for required_field in ("period", "title", "description"):
        if required_field in data and data[required_field] is None:
            raise HTTPException(
                status_code=422,
                detail=f"{required_field} cannot be null.",
            )

    entry = update_journey_entry(journey_id, data)

    if entry is None:
        raise HTTPException(
            status_code=404,
            detail="Journey entry not found.",
        )

    return entry


@router.delete(
    "/{journey_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_journey_route(
    journey_id: UUID,
    _admin=Depends(get_current_admin),
):
    if not delete_journey_entry(journey_id):
        raise HTTPException(
            status_code=404,
            detail="Journey entry not found.",
        )

    return Response(status_code=status.HTTP_204_NO_CONTENT)
