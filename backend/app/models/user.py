from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

class User(BaseModel):
    id: Optional[PyObjectId] = None
    email: EmailStr
    username: str
    password_hash: str
    created_at: datetime = datetime.now()
    interview_history: List[str] = []
    resume_id: Optional[str] = None
    performance_metrics: dict = {}
    
    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}