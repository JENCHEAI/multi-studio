import logging
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.schemas import GenerationRequest, GenerationResponse
from app.providers import provider_status, generate_text, generate_image


logger = logging.getLogger(__name__)

app = FastAPI(title=settings.app_name, version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_origin,
        "http://127.0.0.1:5500",
        "http://localhost:8000"
    ],
    allow_origin_regex=r".*",
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "app": settings.app_name,
        "environment": settings.app_env
    }


@app.get("/api/providers")
async def providers():
    return {
        "text": provider_status("text"),
        "image": provider_status("image"),
        "video": provider_status("video"),
        "music": provider_status("music"),
        "note": "Provider status indicates configuration, not guaranteed generation."
    }


@app.post("/api/generations", response_model=GenerationResponse)
async def create_generation(req: GenerationRequest):
    job_id = str(uuid4())

    if req.studio in ("text", "writing", "document"):
        try:
            output = await generate_text(
                f"Tool: {req.tool}\nUser brief:\n{req.prompt}",
                req.style,
                req.output_format
            )

            return {
                "status": "completed",
                "job_id": job_id,
                "message": output,
                "provider_configured": True
            }

        except RuntimeError as exc:
            logger.exception("Text provider configuration error")
            raise HTTPException(status_code=503, detail=str(exc))

        except Exception as exc:
            logger.exception(
                "Text generation failed. Tool=%s",
                req.tool
            )
            raise HTTPException(
                status_code=502,
                detail=f"Text generation failed: {type(exc).__name__}"
            )

    if req.studio in ("graphics", "image"):
        try:
            image_data = await generate_image(
                f"Create a professional, high-quality image "
                f"based on this brief: {req.prompt}. "
                f"Style: {req.style}. "
                f"Format: {req.output_format}."
            )

            return {
                "status": "completed",
                "job_id": job_id,
                "message": "Image generated successfully.",
                "provider_configured": True,
                "image_data": image_data
            }

        except RuntimeError as exc:
            logger.exception(
                "Image provider configuration error. Studio=%s Tool=%s",
                req.studio,
                req.tool
            )
            raise HTTPException(status_code=503, detail=str(exc))

        except Exception as exc:
            logger.exception(
                "Image generation failed. Studio=%s Tool=%s Error=%s",
                req.studio,
                req.tool,
                type(exc).__name__
            )
            raise HTTPException(
                status_code=502,
                detail=f"Image generation failed: {type(exc).__name__}: {str(exc)}"
            )

    raise HTTPException(
        status_code=501,
        detail=(
            f"{req.studio.title()} generation is not connected yet. "
            "Select a provider and implement its adapter before enabling this tool."
        )
    )
