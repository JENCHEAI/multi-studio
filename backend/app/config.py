from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "JENCHE AI MULTI STUDIO"
    app_env: str = "development"
    frontend_origin: str = "http://localhost:5500"
    text_provider_url: str = ""
    text_provider_api_key: str = ""
    text_provider_model: str = ""
    image_provider_url: str = ""
    image_provider_api_key: str = ""
    openai_api_key: str = ""
    video_provider_url: str = ""
    video_provider_api_key: str = ""
    audio_provider_url: str = ""
    audio_provider_api_key: str = ""
    supabase_url: str = ""
    supabase_service_role_key: str = ""
    max_upload_mb: int = 20

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
