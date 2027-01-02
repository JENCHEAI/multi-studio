import asyncio
import base64
import logging
import httpx
import os
import mimetypes

from pathlib import Path
from gradio_client import Client

from google import genai
from google.genai import types

from app.config import settings


logger = logging.getLogger(__name__)


# PROVIDER STATUS

def provider_status(studio: str) -> bool:

    if studio in ("text", "writing", "document"):
        return bool(
            settings.text_provider_url
            and settings.text_provider_api_key
            and settings.text_provider_model
        )

    if studio in ("image", "graphics"):
        return bool(settings.gemini_api_key)

    if studio == "video":
        # Veo is not connected to the main generation route yet.
        return False

    if studio == "music":
        return bool(
            settings.audio_provider_url
            and settings.audio_provider_api_key
        )

    return False


# AI TEXT GENERATION

async def generate_text(
    prompt: str,
    style: str,
    output_format: str
) -> str:

    if not provider_status("text"):
        raise RuntimeError(
            "Text provider is not configured. Add TEXT_PROVIDER_URL, "
            "TEXT_PROVIDER_API_KEY and TEXT_PROVIDER_MODEL."
        )

    url = (
        settings.text_provider_url.rstrip("/")
        + "/chat/completions"
    )

    headers = {
        "Authorization": f"Bearer {settings.text_provider_api_key}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": settings.text_provider_model,
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are the JENCHE AI MULTI STUDIO creative assistant. "
                    f"Style: {style}. Output format: {output_format}. "
                    "Produce accurate, original and useful work. "
                    "Do not invent missing factual details."
                )
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    }

    async with httpx.AsyncClient(timeout=90) as client:
        response = await client.post(
            url,
            headers=headers,
            json=payload
        )
        response.raise_for_status()
        data = response.json()

    try:
        return data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError) as exc:
        raise RuntimeError(
            "Text provider returned an unexpected response."
        ) from exc


# MEDIA JOB PLACEHOLDER

async def submit_media_job(
    studio: str,
    tool: str,
    prompt: str
):

    if not provider_status(studio):
        raise RuntimeError(
            f"{studio.title()} provider is not configured."
        )

    raise NotImplementedError(
        f"{studio.title()} provider adapter is not implemented."
    )


# GOOGLE GEMINI IMAGE GENERATION

def _generate_gemini_image(prompt: str) -> str:

    if not settings.gemini_api_key:
        raise RuntimeError(
            "Google Gemini API key is not configured."
        )

    client = genai.Client(
        api_key=settings.gemini_api_key
    )

    response = client.models.generate_content(
        model="gemini-3.1-flash-image",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_modalities=["IMAGE"]
        )
    )

    if not response.candidates:
        raise RuntimeError(
            "Gemini returned no image candidates."
        )

    for candidate in response.candidates:

        if not candidate.content:
            continue

        for part in candidate.content.parts or []:

            if not part.inline_data:
                continue

            image_bytes = part.inline_data.data

            if not image_bytes:
                continue

            if isinstance(image_bytes, str):
                image_bytes = base64.b64decode(image_bytes)

            encoded = base64.b64encode(
                image_bytes
            ).decode("utf-8")

            mime_type = (
                part.inline_data.mime_type
                or "image/png"
            )

            return f"data:{mime_type};base64,{encoded}"

    raise RuntimeError(
        "Gemini did not return image data. "
        "Check the model response and API access."
    )


async def generate_image(prompt: str) -> str:

    if not settings.gemini_api_key:
        raise RuntimeError(
            "Google Gemini API key is not configured."
        )

    try:
        return await asyncio.to_thread(
            _generate_gemini_image,
            prompt
        )
    except Exception:
        logger.exception("Gemini image generation failed")
        raise


# EXISTING RUNWAY BACKUP INTEGRATION

RUNWAY_VERSION = "2024-11-06"


def runway_headers():

    if not settings.video_provider_api_key:
        raise RuntimeError(
            "Runway API key is not configured."
        )

    return {
        "Authorization": (
            f"Bearer {settings.video_provider_api_key.strip()}"
        ),
        "X-Runway-Version": RUNWAY_VERSION,
        "Content-Type": "application/json"
    }


async def runway_create_task(
    endpoint: str,
    payload: dict
):

    if not settings.video_provider_url:
        raise RuntimeError(
            "Runway API URL is not configured."
        )

    url = (
        settings.video_provider_url.rstrip("/")
        + endpoint
    )

    async with httpx.AsyncClient(timeout=90) as client:

        response = await client.post(
            url,
            headers=runway_headers(),
            json=payload
        )

        response.raise_for_status()

        return response.json()


async def generate_video_task(
    prompt: str,
    duration: int = 5,
    ratio: str = "1280:720",
    prompt_image: str = None
):

    if prompt_image:

        endpoint = "/v1/image_to_video"

        payload = {
            "model": "kling_4",
            "promptImage": prompt_image,
            "promptText": prompt,
            "duration": duration,
            "ratio": "auto_720p"
        }

    else:

        endpoint = "/v1/text_to_video"

        payload = {
            "model": "kling_4",
            "promptText": prompt,
            "duration": duration,
            "ratio": ratio
        }

    return await runway_create_task(
        endpoint,
        payload
    )


# EXISTING MUSIC FUNCTION

async def generate_music_task(
    prompt: str,
    duration: int = 30,
    instrumental: bool = False
):

    payload = {
        "model": "eleven_music_v2_5",
        "promptText": prompt,
        "duration": duration,
        "instrumental": instrumental,
        "format": "mp3"
    }

    return await runway_create_task(
        "/v1/text_to_music",
        payload
    )


# EXISTING SPEECH FUNCTION

async def generate_speech_task(prompt: str):

    payload = {
        "model": "eleven_v4",
        "promptText": prompt,
        "outputFormat": "mp3"
    }

    return await runway_create_task(
        "/v1/text_to_speech",
        payload
    )


# RUNWAY TASK STATUS

async def get_runway_task(task_id: str):

    if not settings.video_provider_url:
        raise RuntimeError(
            "Runway API URL is not configured."
        )

    url = (
        settings.video_provider_url.rstrip("/")
        + f"/v1/tasks/{task_id}"
    )

    async with httpx.AsyncClient(timeout=30) as client:

        response = await client.get(
            url,
            headers=runway_headers()
        )

        response.raise_for_status()

        return response.json()
