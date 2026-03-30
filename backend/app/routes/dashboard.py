from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import date
from app.database import get_db
from app.models.user import User
from app.models.project import Project
from app.models.task import Task, TaskStatus
from app.auth.utils import get_current_user

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/statistics")
async def get_statistics(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Total projects for this user
    total_projects = await db.scalar(
        select(func.count(Project.id)).where(Project.owner_id == current_user.id)
    )

    # Get user's project ids
    project_ids_result = await db.execute(
        select(Project.id).where(Project.owner_id == current_user.id)
    )
    project_ids = [row[0] for row in project_ids_result.all()]

    if project_ids:
        # Total tasks across user's projects
        total_tasks = await db.scalar(
            select(func.count(Task.id)).where(Task.project_id.in_(project_ids))
        )

        # Completed tasks
        completed_tasks = await db.scalar(
            select(func.count(Task.id)).where(
                Task.project_id.in_(project_ids),
                Task.status == TaskStatus.done,
            )
        )

        # Tasks by status
        status_result = await db.execute(
            select(Task.status, func.count(Task.id))
            .where(Task.project_id.in_(project_ids))
            .group_by(Task.status)
        )
        tasks_by_status = [
            {"status": row[0].value, "count": row[1]} for row in status_result.all()
        ]

        # Tasks by project
        project_result = await db.execute(
            select(Project.name, func.count(Task.id))
            .join(Task, Task.project_id == Project.id)
            .where(Project.id.in_(project_ids))
            .group_by(Project.name)
        )
        tasks_by_project = [
            {"project": row[0], "count": row[1]} for row in project_result.all()
        ]
    else:
        total_tasks = 0
        completed_tasks = 0
        tasks_by_status = []
        tasks_by_project = []

    pending_tasks = (total_tasks or 0) - (completed_tasks or 0)

    return {
        "total_projects": total_projects or 0,
        "total_tasks": total_tasks or 0,
        "completed_tasks": completed_tasks or 0,
        "pending_tasks": pending_tasks,
        "tasks_by_status": tasks_by_status,
        "tasks_by_project": tasks_by_project,
    }


@router.get("/tasks/today")
async def get_today_tasks(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()

    project_ids_result = await db.execute(
        select(Project.id).where(Project.owner_id == current_user.id)
    )
    project_ids = [row[0] for row in project_ids_result.all()]

    if not project_ids:
        return []

    result = await db.execute(
        select(Task).where(
            Task.project_id.in_(project_ids),
            Task.due_date == today,
        )
    )
    tasks = result.scalars().all()

    return [
        {
            "id": t.id,
            "title": t.title,
            "description": t.description,
            "status": t.status.value,
            "due_date": str(t.due_date) if t.due_date else None,
            "assigned_user_id": t.assigned_user_id,
            "project_id": t.project_id,
        }
        for t in tasks
    ]
