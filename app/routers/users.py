from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models import User
from app.schemas.users import UserResponse, UserRoleUpdate
from app.core.security import get_current_user, get_current_admin
from app.services.user_service import get_all_users, update_user_role

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
def get_my_profile(current_user: User = Depends(get_current_user)):
    return current_user


@router.get("/", response_model=list[UserResponse])
def get_all_users_endpoint(db: Session = Depends(get_db), current_admin: User = Depends(get_current_admin)):
    return get_all_users(db)


@router.patch("/{user_id}/role", response_model=UserResponse)
def update_user_role_endpoint(user_id: int, role_data: UserRoleUpdate, db: Session = Depends(get_db), current_admin: User = Depends(get_current_admin)):
    return update_user_role(db, user_id, role_data.role, current_admin)