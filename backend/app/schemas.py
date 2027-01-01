from pydantic import BaseModel, Field
from typing import Literal, Optional

Studio = Literal["text", "image", "video", "music", "graphics", "writing", "document"]

class GenerationRequest(BaseModel):
    studio: Studio
    tool: str = Field(min_length=2, max_length=100)
    prompt: str = Field(min_length=2, max_length=12000)
    style: str = Field(default="Professional", max_length=100)
    output_format: str = Field(default="Standard", max_length=100)
    reference_asset_id: Optional[str] = None

class GenerationResponse(BaseModel):
    status: str
    job_id: str
    message: str
    provider_configured: bool
    image_data: Optional[str] = None
