"""
Hostel Management Portal - FastAPI Backend
Main application entry point.

Flow: React → FastAPI → Supabase (PostgreSQL via direct connection string)
"""

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
from models import Student, StudentResponse
from routers import rooms, complaints
from typing import List

# Create tables if they don't exist (mirrors supabase_schema.sql)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Hostel Management Portal API",
    description="Backend API for managing hostel rooms, students, and complaints. "
                "Connected to Supabase PostgreSQL via direct connection string.",
    version="1.0.0",
)

# CORS configuration — allow React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(rooms.router)
app.include_router(complaints.router)


@app.get("/", tags=["Health"])
def health_check():
    """Health check endpoint — confirms API and DB are running."""
    return {
        "status": "healthy",
        "service": "Hostel Management Portal API",
        "version": "1.0.0",
        "database": "Supabase PostgreSQL (direct connection)",
    }


@app.get("/students", response_model=List[StudentResponse], tags=["Students"])
def get_students(db: Session = Depends(get_db)):
    """Fetch all students (used for complaint form dropdown)."""
    students = db.query(Student).order_by(Student.name).all()
    return [
        StudentResponse(
            id=str(s.id),
            name=s.name,
            room_id=str(s.room_id) if s.room_id else None,
        )
        for s in students
    ]
