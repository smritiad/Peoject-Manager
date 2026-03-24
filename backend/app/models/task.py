from sqlalchemy import String, Integer, ForeignKey, Text, Date, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base
from datetime import date
from typing import Optional
import enum


class TaskStatus(str, enum.Enum):
    todo = "todo"
    in_progress = "in_progress"
    done = "done"


class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    status: Mapped[TaskStatus] = mapped_column(
        Enum(TaskStatus), default=TaskStatus.todo, nullable=False)
    due_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    assigned_user_id: Mapped[Optional[int]] = mapped_column(
        Integer, ForeignKey("users.id"), nullable=True)
    project_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("projects.id"), nullable=False)

    project: Mapped["Project"] = relationship(
        "Project", back_populates="tasks")
