from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

class InterviewDomain(str, Enum):
    WEB_DEVELOPMENT = "web_development"
    AI_ML = "ai_ml"
    DATA_SCIENCE = "data_science"
    SOFTWARE_ENGINEERING = "software_engineering"
    GENERAL = "general"

class Message(BaseModel):
    role: str  # 'user' or 'assistant'
    content: str
    timestamp: datetime = datetime.now()
    feedback: Optional[Dict[str, Any]] = None

class InterviewSession(BaseModel):
    id: str
    user_id: str
    domain: InterviewDomain
    start_time: datetime
    end_time: Optional[datetime] = None
    messages: List[Message]
    overall_score: Optional[float] = None
    final_feedback: Optional[str] = None
    status: str = "active"  # active, completed, abandoned