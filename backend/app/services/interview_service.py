from typing import Dict, List, Optional
from datetime import datetime
import uuid
from app.models.interview import InterviewSession, Message, InterviewDomain
from app.agents.interview_agent import InterviewAgent
from app.agents.evaluator_agent import EvaluatorAgent
from app.config import settings
import motor.motor_asyncio

class InterviewService:
    def __init__(self):
        self.client = motor.motor_asyncio.AsyncIOMotorClient(settings.MONGODB_URL)
        self.db = self.client[settings.DATABASE_NAME]
        self.sessions = self.db.interview_sessions
        self.evaluator = EvaluatorAgent()
        self.active_agents = {}  # Store active interview agents
        
    async def create_session(self, user_id: str, domain: InterviewDomain) -> Dict:
        """Create a new interview session"""
        session_id = str(uuid.uuid4())
        
        # Create interview agent
        agent = InterviewAgent(domain=domain.value, difficulty="medium")
        self.active_agents[session_id] = agent
        
        # Get first question
        first_question = await agent.get_next_question()
        
        # Create session
        session = InterviewSession(
            id=session_id,
            user_id=user_id,
            domain=domain,
            start_time=datetime.now(),
            messages=[
                Message(role="assistant", content=first_question)
            ],
            status="active"
        )
        
        await self.sessions.insert_one(session.dict())
        
        return {
            "session_id": session_id,
            "first_question": first_question,
            "message": "Interview session started"
        }
    
    async def submit_response(self, session_id: str, response_text: str) -> Dict:
        """Submit user response and get next question"""
        # Get session
        session = await self.sessions.find_one({"id": session_id})
        if not session:
            return {"error": "Session not found"}
        
        # Get agent
        agent = self.active_agents.get(session_id)
        if not agent:
            agent = InterviewAgent(domain=session["domain"], difficulty="medium")
            self.active_agents[session_id] = agent
            
            # Replay conversation history
            for msg in session["messages"]:
                if msg["role"] == "user":
                    agent.memory.chat_memory.add_user_message(msg["content"])
                else:
                    agent.memory.chat_memory.add_ai_message(msg["content"])
        
        # Evaluate response
        last_question = session["messages"][-1]["content"]
        evaluation = await agent.evaluate_response(last_question, response_text)
        
        # Store user message
        user_message = Message(role="user", content=response_text, feedback=evaluation)
        
        # Get next question
        next_question = await agent.get_next_question(response_text)
        assistant_message = Message(role="assistant", content=next_question)
        
        # Update session
        await self.sessions.update_one(
            {"id": session_id},
            {
                "$push": {
                    "messages": {
                        "$each": [user_message.dict(), assistant_message.dict()]
                    }
                }
            }
        )
        
        return {
            "question": next_question,
            "feedback": evaluation,
            "session_id": session_id
        }
    
    async def end_session(self, session_id: str) -> Dict:
        """End interview session and get final evaluation"""
        session = await self.sessions.find_one({"id": session_id})
        if not session:
            return {"error": "Session not found"}
        
        # Get all messages
        messages = session["messages"]
        
        # Evaluate complete session
        final_evaluation = await self.evaluator.evaluate_complete_session(messages)
        
        # Update session
        await self.sessions.update_one(
            {"id": session_id},
            {
                "$set": {
                    "end_time": datetime.now(),
                    "overall_score": final_evaluation.get("overall_score", 0),
                    "final_feedback": final_evaluation.get("detailed_feedback", ""),
                    "status": "completed"
                }
            }
        )
        
        # Clean up agent
        if session_id in self.active_agents:
            del self.active_agents[session_id]
        
        return final_evaluation
    
    async def get_session_history(self, session_id: str) -> Dict:
        """Get session conversation history"""
        session = await self.sessions.find_one({"id": session_id})
        if not session:
            return {"error": "Session not found"}
        
        return {
            "session_id": session_id,
            "domain": session["domain"],
            "start_time": session["start_time"],
            "end_time": session.get("end_time"),
            "overall_score": session.get("overall_score"),
            "final_feedback": session.get("final_feedback"),
            "messages": session["messages"],
            "status": session["status"]
        }

interview_service = InterviewService()