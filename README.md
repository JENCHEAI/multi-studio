# JENCHE AI MULTI STUDIO — SPCK + GitHub setup

## Folder structure
- `frontend/` — static website; edit in SPCK.
- `backend/` — FastAPI service; deploy separately on a Python host.
- `.gitignore` — prevents local secrets from being committed.

## SPCK Editor
1. Extract this ZIP on your Android device.
2. In SPCK, open/import the `frontend` folder as a project.
3. Edit HTML/CSS/JS in `frontend`.
4. Do not put API keys in frontend files.
5. Before connecting to a deployed backend, edit `frontend/config.js` and set `API_BASE_URL` to your deployed HTTPS API URL.

## GitHub
Create a repository named `jenche-ai-multi-studio`.
Upload the contents of this project, keeping the `frontend` and `backend` folders.
Never upload `.env` or real API keys.

## Backend deployment
Deploy the `backend` folder to a Python hosting provider that supports FastAPI. Set the start command to:
`uvicorn app.main:app --host 0.0.0.0 --port $PORT`
Set the root directory to `backend` if the host supports monorepo root directories.
Add environment variables from `.env.example` in the hosting dashboard, using real secret values only there.

## Supabase
Create a Supabase project and run `backend/supabase/schema.sql` in SQL Editor. Do not expose the service-role key to the frontend.

## Current state
The frontend has the studio/tool catalogue and local prompt brief builder. The backend scaffold exposes health, provider-status and text-generation endpoints. Actual text generation needs a compatible provider URL, API key and model. Image/video/audio providers still need their provider-specific adapters. Authentication, upload, job queue and persistence are not production-ready yet.
