from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import User


def get_all_users(db: Session):
    return db.query(User).all()


def update_user_role(db: Session, user_id: int, new_role: str, current_admin: User):
    user = db.query(User).filter(User.id == user_id).first()

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    if user.role == new_role:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"User already has the role '{new_role}'"
        )

    if user.id == current_admin.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot change your own role"
        )

    if user.role == "admin" and new_role == "member":
        admin_count = db.query(User).filter(User.role == "admin").count()

        if admin_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot remove the last admin"
            )

    user.role = new_role

    db.commit()
    db.refresh(user)

    return user