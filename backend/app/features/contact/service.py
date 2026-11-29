from app.core.supabase import get_admin_supabase


def create_contact_message(data: dict) -> None:
    get_admin_supabase().table("contact_messages").insert(data).execute()
