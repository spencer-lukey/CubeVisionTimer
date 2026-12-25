"""
One of many endpoints of the FastAPI, can add to this folder for more.
"""

from fastapi import APIRouter, UploadFile

router = APIRouter(prefix="/solves")

@router.post("")
async def upload_solve(video: UploadFile):
    return {"filename": video.filename}