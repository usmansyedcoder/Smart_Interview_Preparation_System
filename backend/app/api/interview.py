from fastapi import APIRouter, HTTPException, Depends
from typing import Optional
from pydantic import BaseModel
from app.services.interview_service import interview_service
from app.models.interview import InterviewDomain

router = APIRouter()

class StartInterviewRequest(BaseModel):
    user_id: str
    domain: InterviewDomain

class SubmitResponseRequest(BaseModel):
    session_id: str
    response: str

class EndSessionRequest(BaseModel):
    session_id: str

@router.post("/start")
async def start_interview(request: StartInterviewRequest):
    """Start a new AI-powered interview session"""
    try:
        result = await interview_service.create_session(
            user_id=request.user_id,
            domain=request.domain
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/respond")
async def submit_response(request: SubmitResponseRequest):
    """Submit response and get next question with feedback"""
    try:
        result = await interview_service.submit_response(
            session_id=request.session_id,
            response_text=request.response
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/end")
async def end_session(request: EndSessionRequest):
    """End interview session and get final evaluation"""
    try:
        result = await interview_service.end_session(request.session_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history/{session_id}")
async def get_history(session_id: str):
    """Get interview session history"""
    try:
        result = await interview_service.get_session_history(session_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))