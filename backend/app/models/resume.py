from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ResumeAnalysis(BaseModel):
    filename: str
    upload_date: datetime
    ats_score: int
    suggestions: List[str]
    skills: List[str]
    missing_keywords: List[str]
    formatting_issues: List[str]
    optimized_content: Optional[str] = None
    
class Resume(BaseModel):
    id: str
    user_id: str
    filename: str
    file_path: str
    analysis: Optional[ResumeAnalysis] = None
    uploaded_at: datetime = datetime.now()