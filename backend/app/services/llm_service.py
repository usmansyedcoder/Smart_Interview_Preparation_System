from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.schema import HumanMessage, SystemMessage
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain
import json
from typing import List, Dict
from app.config import settings

class LLMService:
    def __init__(self):
        self.llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            temperature=0.7,
            api_key=settings.OPENAI_API_KEY
        )
        
    async def generate_questions(self, domain: str, difficulty: str, num_questions: int = 5) -> List[Dict]:
        """Generate interview questions based on domain and difficulty"""
        prompt = f"""Generate {num_questions} {difficulty} difficulty interview questions for a {domain} position.
        For each question, provide:
        1. The question text
        2. Expected keywords that should be in the answer
        3. A sample answer
        
        Format as JSON array with fields: question, keywords, sample_answer"""
        
        response = await self.llm.apredict(prompt)
        questions = json.loads(response)
        return questions
    
    async def evaluate_response(self, question: str, response: str, expected_keywords: List[str]) -> Dict:
        """Evaluate user's response using AI"""
        prompt = f"""
        Question: {question}
        User's Answer: {response}
        Expected Keywords: {', '.join(expected_keywords)}
        
        Evaluate this answer and provide:
        1. Relevance Score (0-100)
        2. Keyword Match Score (0-100)
        3. Communication Clarity Score (0-100)
        4. Overall Score (0-100)
        5. Detailed Feedback
        6. Suggestions for Improvement
        
        Format as JSON.
        """
        
        evaluation = await self.llm.apredict(prompt)
        return json.loads(evaluation)
    
    async def analyze_resume(self, resume_text: str) -> Dict:
        """Analyze resume and provide ATS optimization suggestions"""
        prompt = f"""
        Analyze this resume and provide:
        1. ATS Score (0-100)
        2. Missing Keywords (relevant to job market)
        3. Formatting Issues
        4. Skills Identified
        5. Improvement Suggestions
        6. Optimized Version
        
        Resume Content:
        {resume_text}
        
        Format as JSON.
        """
        
        analysis = await self.llm.apredict(prompt)
        return json.loads(analysis)
    
    async def conduct_interview(self, domain: str, user_responses: List[Dict]) -> str:
        """Conduct a dynamic interview with follow-up questions"""
        memory = ConversationBufferMemory()
        conversation = ConversationChain(
            llm=self.llm,
            memory=memory,
            verbose=True
        )
        
        context = f"You are conducting a {domain} interview. Ask relevant questions and provide feedback."
        response = await conversation.apredict(input=context)
        return response

llm_service = LLMService()