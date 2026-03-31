from langchain_openai import ChatOpenAI
from typing import Dict, List, Any
import json
from app.config import settings

class EvaluatorAgent:
    def __init__(self):
        self.llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            temperature=0.3,
            api_key=settings.OPENAI_API_KEY
        )
    
    async def evaluate_complete_session(self, messages: List[Dict]) -> Dict[str, Any]:
        """Evaluate entire interview session"""
        conversation = "\n".join([
            f"{msg['role']}: {msg['content']}" 
            for msg in messages
        ])
        
        evaluation_prompt = f"""
        Analyze this complete interview conversation and provide comprehensive evaluation:
        
        {conversation}
        
        Provide detailed evaluation in JSON format with:
        - overall_score: (0-100)
        - technical_score: (0-100)
        - communication_score: (0-100)
        - problem_solving_score: (0-100)
        - strengths: (list of key strengths demonstrated)
        - weaknesses: (list of areas needing improvement)
        - detailed_feedback: (paragraph of comprehensive feedback)
        - recommendations: (specific recommendations for improvement)
        """
        
        evaluation = await self.llm.apredict(evaluation_prompt)
        
        try:
            return json.loads(evaluation)
        except:
            return {
                "overall_score": 75,
                "technical_score": 70,
                "communication_score": 80,
                "problem_solving_score": 75,
                "strengths": ["Participated well"],
                "weaknesses": ["Need more depth in answers"],
                "detailed_feedback": "Good attempt overall. Keep practicing to improve depth of answers.",
                "recommendations": ["Study more technical concepts", "Practice answering concisely"]
            }
    
    async def generate_follow_up(self, context: str, last_response: str) -> str:
        """Generate intelligent follow-up question"""
        prompt = f"""
        Based on the candidate's last response, generate a relevant follow-up question.
        
        Context: {context}
        Last Response: {last_response}
        
        Generate a natural follow-up question that digs deeper or explores related topics.
        """
        
        response = await self.llm.apredict(prompt)
        return response