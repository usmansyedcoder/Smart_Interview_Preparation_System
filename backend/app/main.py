from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import interview, resume
from app.config import settings

app = FastAPI(
    title=settings.APP_NAME,
    description="AI-Powered Smart Interview Preparation System with Agentic LLM",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(interview.router, prefix=f"{settings.API_V1_PREFIX}/interview", tags=["interview"])
app.include_router(resume.router, prefix=f"{settings.API_V1_PREFIX}/resume", tags=["resume"])

@app.get("/")
async def root():
    return {
        "message": "AI-Powered Smart Interview Preparation System",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}