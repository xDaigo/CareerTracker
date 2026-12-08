from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator


class ApplicationCreate(BaseModel):
    company_name: str = Field(min_length=1, max_length=150)
    job_title: str = Field(min_length=1, max_length=150)

    location: str | None = Field(default=None, max_length=150)

    salary_min: int | None = Field(default=None, ge=0)
    salary_max: int | None = Field(default=None, ge=0)

    japanese_level: str | None = Field(default=None, max_length=10)

    status: Literal[
        "saved",
        "applied",
        "interview",
        "offer",
        "rejected",
        "withdrawn"
    ] = "saved"

    job_url: str | None = None
    notes: str | None = None
    applied_at: date | None = None

    @model_validator(mode="after")
    def validate_salary(self):
        if (
            self.salary_min is not None
            and self.salary_max is not None
            and self.salary_min > self.salary_max
        ):
            raise ValueError("Minimum salary cannot exceed maximum salary")

        return self


class ApplicationResponse(ApplicationCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)