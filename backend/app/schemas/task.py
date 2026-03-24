from pydantic import BaseModel
from typing import Optional
from datetime import date
from enum import Enum


class TaskStatusEnum(str, Enum):
    todo = "todo"
    in_progress = "in_progress"
    done = "done"


class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    status: TaskStatusEnum = TaskStatusEnum.todo
    due_date: Optional[date] = None
    assigned_user_id: Optional[int] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[TaskStatusEnum] = None
    due_date: Optional[date] = None
    assigned_user_id: Optional[int] = None


class TaskResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    status: TaskStatusEnum
    due_date: Optional[date]
    assigned_user_id: Optional[int]
    project_id: int

    class Config:
        from_attributes = True
