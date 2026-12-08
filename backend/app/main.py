from fastapi import FastAPI
from app.routers import applications
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CareerTrack API",
    description="API for CareerTrack application",
    version="0.1.0",

)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type"],
)

app.include_router(applications.router)

@app.get("/")
def root():
    return {"message": "Welcome to the CareerTrack API!"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/version")
def version():
    return {
        "application": "CareerTrack",
        "version": "0.1.0",
        "environment": "development"}