from uuid import UUID

from app.core.supabase import get_admin_supabase, get_supabase


def get_all_journey_entries() -> list[dict]:
    response = (
        get_supabase()
        .table("journey")
        .select("*")
        .order("display_order")
        .execute()
    )
    return response.data or []


def get_journey_entry_by_id(journey_id: UUID) -> dict | None:
    response = (
        get_supabase()
        .table("journey")
        .select("*")
        .eq("id", str(journey_id))
        .limit(1)
        .execute()
    )
    records = response.data or []
    return records[0] if records else None


def create_journey_entry(data: dict) -> dict:
    response = (
        get_admin_supabase()
        .table("journey")
        .insert(data)
        .select("*")
        .execute()
    )
    return response.data[0]


def update_journey_entry(journey_id: UUID, data: dict) -> dict | None:
    response = (
        get_admin_supabase()
        .table("journey")
        .update(data)
        .eq("id", str(journey_id))
        .select("*")
        .execute()
    )
    records = response.data or []
    return records[0] if records else None


def delete_journey_entry(journey_id: UUID) -> bool:
    response = (
        get_admin_supabase()
        .table("journey")
        .delete()
        .eq("id", str(journey_id))
        .select("id")
        .execute()
    )
    return bool(response.data)
