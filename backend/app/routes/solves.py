"""
One of many endpoints of the FastAPI, can add to this folder for more.
"""
from typing import Literal
from uuid import uuid4
from fastapi import FastAPI, APIRouter, HTTPException, UploadFile
from pydantic import BaseModel

router = APIRouter(prefix="/solves")
solves = [{"scramble": "U R U", "time": 8.03, "penalty": 0},
          {"scramble": "U R U", "time": 8.03, "penalty": 1},
          {"scramble": "U R U", "time": 8.03, "penalty": 0},
          {"scramble": "U R U", "time": 8.03, "penalty": 0},
          {"scramble": "U R U", "time": 8.03, "penalty": 0},
          {"scramble": "U R U", "time": 8.03, "penalty": -1},
          {"scramble": "U R U", "time": 8.03, "penalty": 0}]


# Create templatea for solves to get added to db
# DB links of video can be stored and then saved in "link"?
class VideoAttachment(BaseModel): 
    filename: str
    link: str


# Include video attachment if there is one, scramble and time as solve
class NewSolve(BaseModel):
    video: VideoAttachment
    scramble: str
    time_ms: int
    penalty: int


@router.get("")
async def get_solves(end_idx: int, num_solves: int):
    return solves[end_idx:end_idx - num_solves: -1]

@router.post("")
async def upload_solve(body: NewSolve):
    return {
    }