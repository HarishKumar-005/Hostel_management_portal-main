"""
Database models (SQLAlchemy ORM) and API schemas (Pydantic).
"""

import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Text, ForeignKey, DateTime, CheckConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from pydantic import BaseModel, Field, field_validator
from typing import Optional

from database import Base


# ============================================================
# SQLAlchemy ORM Models (Database Tables)
# ============================================================

class Room(Base):
    """Rooms table — stores hostel room information."""
    __tablename__ = "rooms"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    room_no = Column(Text, nullable=False)
    capacity = Column(Integer, nullable=False)
    occupied = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

    # Relationship
    students = relationship("Student", back_populates="room", cascade="all, delete-orphan")

    __table_args__ = (
        CheckConstraint("capacity > 0", name="check_capacity_positive"),
    )


class Student(Base):
    """Students table — stores student records linked to rooms."""
    __tablename__ = "students"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(Text, nullable=False)
    room_id = Column(UUID(as_uuid=True), ForeignKey("rooms.id", ondelete="CASCADE"))
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

    # Relationships
    room = relationship("Room", back_populates="students")
    complaints = relationship("Complaint", back_populates="student", cascade="all, delete-orphan")


class Complaint(Base):
    """Complaints table — stores student complaints."""
    __tablename__ = "complaints"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"))
    issue = Column(Text, nullable=False)
    status = Column(Text, nullable=False, default="pending")
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

    # Relationship
    student = relationship("Student", back_populates="complaints")


# ============================================================
# Pydantic Schemas (API Request/Response Validation)
# ============================================================

# --- Room Schemas ---

class RoomCreate(BaseModel):
    """Schema for creating a new room."""
    room_no: str = Field(..., min_length=1, description="Room number (cannot be empty)")
    capacity: int = Field(..., gt=0, description="Room capacity (must be > 0)")
    occupied: int = Field(default=0, ge=0, description="Number of occupied beds")

    @field_validator("room_no")
    @classmethod
    def room_no_not_blank(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Room number cannot be blank")
        return v.strip()


class RoomResponse(BaseModel):
    """Schema for room API response."""
    id: str
    room_no: str
    capacity: int
    occupied: int

    class Config:
        from_attributes = True


# --- Student Schemas ---

class StudentResponse(BaseModel):
    """Schema for student API response."""
    id: str
    name: str
    room_id: Optional[str] = None

    class Config:
        from_attributes = True


# --- Complaint Schemas ---

class ComplaintCreate(BaseModel):
    """Schema for creating a new complaint."""
    student_id: str = Field(..., min_length=1, description="Student UUID")
    issue: str = Field(..., min_length=1, description="Complaint issue (cannot be empty)")

    @field_validator("issue")
    @classmethod
    def issue_not_blank(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Issue description cannot be blank")
        return v.strip()


class ComplaintResponse(BaseModel):
    """Schema for complaint API response."""
    id: str
    student_id: str
    issue: str
    status: str
    student_name: Optional[str] = None

    class Config:
        from_attributes = True
