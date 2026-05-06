"""
Database connection module.
Uses SQLAlchemy with direct PostgreSQL connection string to Supabase.
"""

import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load environment variables
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "")

if not DATABASE_URL or "YOUR-PASSWORD" in DATABASE_URL:
    raise ValueError(
        "Missing or incomplete DATABASE_URL. "
        "Please set your Supabase PostgreSQL connection string in backend/.env\n"
        "Example: DATABASE_URL=postgresql://postgres:YOURPASSWORD@db.xxx.supabase.co:5432/postgres"
    )

# Create SQLAlchemy engine with connection pooling
engine = create_engine(
    DATABASE_URL,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,  # Verify connections before using them
    echo=False,          # Set True to see SQL queries in console
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Declarative base for ORM models
Base = declarative_base()


def get_db():
    """
    Dependency that provides a database session.
    Used with FastAPI's Depends() for automatic session management.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
