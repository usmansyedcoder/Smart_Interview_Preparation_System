from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import Optional
from app.agents.resume_agent import ResumeAgent
import PyPDF2
import io

router = APIRouter()
resume_agent = ResumeAgent()

@router.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    """Upload and analyze resume"""
    try:
        # Read file content
        content = await file.read()
        
        # Extract text based on file type
        if file.filename.endswith('.pdf'):
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(content))
            text = ""
            for page in pdf_reader.pages:
                text += page.extract_text()
        else:
            text = content.decode('utf-8')
        
        # Analyze with AI agent
        analysis = await resume_agent.analyze_resume(text)
        
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/ats-tips")
async def get_ats_tips(job_description: str):
    """Get ATS optimization tips for job description"""
    try:
        tips = await resume_agent.generate_ats_tips(job_description)
        return {"tips": tips}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))