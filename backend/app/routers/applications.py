from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select, func, or_
from app.database import get_db
from app.models import Application
from app.schemas import ApplicationCreate, ApplicationResponse


router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


@router.get("", response_model=list[ApplicationResponse])
def get_applications(
    search: str | None = None,
    status: str | None = None,
    location: str | None = None,
    japanese_level: str | None = None,
    salary_min: int | None = None,
    db: Session = Depends(get_db)
):
    query = select(Application)

    if search:
        query = query.where(
            or_(
                Application.company_name.icontains(
                    search, autoescape=True
                ),
                Application.job_title.icontains(
                    search, autoescape=True
                )
            )
        )

    if status:
        query = query.where(Application.status == status)

    if location:
        query = query.where(
            Application.location.icontains(
                location, autoescape=True
            )
        )

    if japanese_level:
        query = query.where(
            Application.japanese_level == japanese_level
        )

    if salary_min is not None:
        query = query.where(
            Application.salary_min >= salary_min
        )

    query = query.order_by(Application.id.desc())

    return db.scalars(query).all()


@router.post(
    "",
    response_model=ApplicationResponse,
    status_code=201
)
def create_application(
    application: ApplicationCreate,
    db: Session = Depends(get_db)
):
    new_application = Application(
        **application.model_dump()
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return new_application

@router.get(
    "/{application_id}",
    response_model=ApplicationResponse
)
def get_application(
    application_id: int,
    db: Session = Depends(get_db)
):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    return application

@router.put(
    "/{application_id}",
    response_model=ApplicationResponse
)
def update_application(
    application_id: int,
    updated_data: ApplicationCreate,
    db: Session = Depends(get_db)
):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    for key, value in updated_data.model_dump().items():
        setattr(application, key, value)

    db.commit()
    db.refresh(application)

    return application

@router.delete(
    "/{application_id}",
    status_code=204
)
def delete_application(
    application_id: int,
    db: Session = Depends(get_db)
):
    application = db.get(Application, application_id)

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    db.delete(application)
    db.commit()

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    total = db.scalar(
        select(func.count(Application.id))
    )

    return {"total": total}