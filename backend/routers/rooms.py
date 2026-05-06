"""
Room management API endpoints.
Uses SQLAlchemy for direct PostgreSQL queries via Supabase connection string.
"""

import uuid
from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Room, RoomCreate, RoomResponse
from typing import List

router = APIRouter(prefix="/rooms", tags=["Rooms"])


@router.get("", response_model=List[RoomResponse])
def get_rooms(db: Session = Depends(get_db)):
    """Fetch all rooms from the database, ordered by room number."""
    try:
        rooms = db.query(Room).order_by(Room.room_no).all()
        return [
            RoomResponse(
                id=str(room.id),
                room_no=room.room_no,
                capacity=room.capacity,
                occupied=room.occupied,
            )
            for room in rooms
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch rooms: {str(e)}"
        )


@router.post("", response_model=RoomResponse, status_code=status.HTTP_201_CREATED)
def create_room(room: RoomCreate, db: Session = Depends(get_db)):
    """Create a new room."""
    try:
        # Check if room_no already exists
        existing = db.query(Room).filter(Room.room_no == room.room_no).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Room '{room.room_no}' already exists"
            )

        # Create new room
        new_room = Room(
            id=uuid.uuid4(),
            room_no=room.room_no,
            capacity=room.capacity,
            occupied=room.occupied,
        )
        db.add(new_room)
        db.commit()
        db.refresh(new_room)

        return RoomResponse(
            id=str(new_room.id),
            room_no=new_room.room_no,
            capacity=new_room.capacity,
            occupied=new_room.occupied,
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create room: {str(e)}"
        )
