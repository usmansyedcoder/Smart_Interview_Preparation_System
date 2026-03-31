import PyPDF2
import magic
from typing import Optional
import uuid
import os
from app.services.llm_service import llm_service
from app.config import settings
import motor.motor_asyncio

class ResumeService:
    def __init__(self):
        self.client = motor.motor_asyncio.AsyncIOMotorClient(settings.MONGODB_URL)
        self.db = self.client[settings.DATABASE_NAME]
        self.resumes = self.db.resumes
        self.upload_dir = "uploads/resumes"
        os.makedirs(self.upload_dir, exist_ok=True)
    
    async def extract_text_from_pdf(self, file_path: str) -> str:
        """Extract text from PDF file"""
        text = ""
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text += page.extract_text()
        return text
    
    async def analyze_resume(self, file_content: bytes, filename: str, user_id: str) -> Dict:
        """Analyze uploaded resume"""
        # Save file
        file_id = str(uuid.uuid4())
        file_path = os.path.join(self.upload_dir, f"{file_id}_{filename}")
        
        with open(file_path, 'wb') as f:
            f.write(file_content)
        
        # Extract text based on file type
        if filename.endswith('.pdf'):
            text = await self.extract_text_from_pdf(file_path)
        else:
            text = file_content.decode('utf-8')
        
        # Analyze with LLM
        analysis = await llm_service.analyze_resume(text)
        
        # Store in database
        resume_data = {
            "id": file_id,
            "user_id": user_id,
            "filename": filename,
            "file_path": file_path,
            "analysis": analysis,
            "uploaded_at": datetime.now()
        }
        
        await self.resumes.insert_one(resume_data)
        
        return {
            "resume_id": file_id,
            "ats_score": analysis.get("ats_score", 0),
            "suggestions": analysis.get("improvement_suggestions", []),
            "skills": analysis.get("skills_identified", []),
            "optimized_content": analysis.get("optimized_version", "")
        }

resume_service = ResumeService()