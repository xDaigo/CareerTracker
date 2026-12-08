from datetime import date, datetime

from sqlalchemy import String, Text, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

class Application(Base):
    __tablename__ = "applications"

    id: Mapped[int] = mapped_column(primary_key=True)

    company_name: Mapped[str] = mapped_column(String(150))
    job_title: Mapped[str] = mapped_column(String(150))

    location: Mapped[str] = mapped_column(String(150))

    salary_min: Mapped[int | None]
    salary_max: Mapped[int | None]

    japanese_level: Mapped[str | None] = mapped_column(String(10))

    status: Mapped[str] = mapped_column(
        String(50),
        default="saved"
        )

    job_url: Mapped[str | None] = mapped_column(Text)
    notes: Mapped[str | None] = mapped_column(Text)

    applied_at: Mapped[date | None]

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )