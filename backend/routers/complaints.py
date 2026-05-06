"""
Complaint management API endpoints.
Uses SQLAlchemy for direct PostgreSQL queries via Supabase connection string.
"""

import uuid
from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Complaint, Student, ComplaintCreate, ComplaintResponse
from typing import List

router = APIRouter(prefix="/complaints", tags=["Complaints"])


@router.get("", response_model=List[ComplaintResponse])
def get_complaints(db: Session = Depends(get_db)):
    """Fetch all complaints with student name joined."""
    try:
        complaints = (
            db.query(Complaint, Student.name)
            .join(Student, Complaint.student_id == Student.id, isouter=True)
            .order_by(Complaint.created_at.desc())
            .all()
        )
        return [
            ComplaintResponse(
                id=str(complaint.id),
                student_id=str(complaint.student_id),
                issue=complaint.issue,
                status=complaint.status,
                student_name=student_name,
            )
            for complaint, student_name in complaints
        ]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch complaints: {str(e)}"
        )


@router.post("", response_model=ComplaintResponse, status_code=status.HTTP_201_CREATED)
def create_complaint(complaint: ComplaintCreate, db: Session = Depends(get_db)):
    """Create a new complaint."""
    try:
        # Verify student exists
        student = db.query(Student).filter(Student.id == complaint.student_id).first()
        if not student:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Student with ID '{complaint.student_id}' not found"
            )

        # Create complaint
        new_complaint = Complaint(
            id=uuid.uuid4(),
            student_id=uuid.UUID(complaint.student_id),
            issue=complaint.issue,
            status="pending",
        )
        db.add(new_complaint)
        db.commit()
        db.refresh(new_complaint)

        return ComplaintResponse(
            id=str(new_complaint.id),
            student_id=str(new_complaint.student_id),
            issue=new_complaint.issue,
            status=new_complaint.status,
            student_name=student.name,
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create complaint: {str(e)}"
        )
