"""
- Creates the FastAPI app, sets up CORS
"""


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import solves

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
)

app.include_router(solves.router)