from app.config import settings
import httpx

def provider_status(studio: str) -> bool:
    if studio in ("text", "writing", "document", "graphics"):
        return bool(settings.text_provider_url and settings.text_provider_api_key and settings.text_provider_model)
    if studio == "image":
        return bool(settings.image_provider_url and settings.image_provider_api_key)
    if studio == "video":
        return bool(settings.video_provider_url and settings.video_provider_api_key)
    if studio == "music":
        return bool(settings.audio_provider_url and settings.audio_provider_api_key)
    return False

async def generate_text(prompt: str, style: str, output_format: str) -> str:
    """OpenAI-compatible chat-completions adapter. Configure a compatible provider in .env."""
    if not provider_status("text"):
        raise RuntimeError("Text provider is not configured. Add TEXT_PROVIDER_URL, TEXT_PROVIDER_API_KEY and TEXT_PROVIDER_MODEL.")
    url = settings.text_provider_url.rstrip("/") + "/chat/completions"
    headers = {"Authorization": f"Bearer {settings.text_provider_api_key}", "Content-Type": "application/json"}
    payload = {
        "model": settings.text_provider_model,
        "messages": [
            {"role": "system", "content": f"You are the JENCHE AI MULTI STUDIO creative assistant. Style: {style}. Output format: {output_format}. Produce accurate, original and useful work. Do not invent missing factual details."},
            {"role": "user", "content": prompt}
        ]
    }
    async with httpx.AsyncClient(timeout=90) as client:
        response = await client.post(url, headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
    return data["choices"][0]["message"]["content"]

async def submit_media_job(studio: str, tool: str, prompt: str):
    """Provider-specific media APIs have different payloads and job lifecycles.
    This explicit adapter boundary prevents pretending one API works for every provider.
    Implement after provider selection and credentials are supplied.
    """
    if not provider_status(studio):
        raise RuntimeError(f"{studio.title()} provider is not configured.")
    raise NotImplementedError(f"{studio.title()} provider adapter needs its provider-specific request and polling implementation.")
