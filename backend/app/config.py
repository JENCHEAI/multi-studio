
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "JENCHE AI MULTI STUDIO"
    app_env: str = "development"
    frontend_origin: str = "http://localhost:5500"

    # Text provider
    text_provider_url: str = ""
    text_provider_api_key: str = ""
    text_provider_model: str = ""

    # Image provider
    image_provider_url: str = ""
    image_provider_api_key: str = ""
    gemini_api_key: str = ""
    openai_api_key: str = ""

    # Google Cloud and Veo
    google_cloud_project: str = ""
    google_cloud_location: str = "us-central1"
    google_application_credentials: str = ""
    google_cloud_storage_bucket: str = ""
    veo_enabled: bool = True

    # Video provider
    video_provider_url: str = ""
    video_provider_api_key: str = ""

    # Audio provider
    audio_provider_url: str = ""
    audio_provider_api_key: str = ""

    # Supabase
    supabase_url: str = ""
    supabase_service_role_key: str = ""

    # Upload settings
    max_upload_mb: int = 20

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()
