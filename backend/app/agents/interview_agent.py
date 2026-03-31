from langchain_openai import ChatOpenAI
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain
from langchain.prompts import (
    ChatPromptTemplate,
    MessagesPlaceholder,
    SystemMessagePromptTemplate,
    HumanMessagePromptTemplate
)
from typing import Dict, List, Any
import json
from app.config import settings

class InterviewAgent:
    def __init__(self, domain: str, difficulty: str = "medium"):
        self.domain = domain
        self.difficulty = difficulty
        self.llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            temperature=0.7,
            api_key=settings.OPENAI_API_KEY
        )
        self.memory = ConversationBufferMemory(
            return_messages=True,
            memory_key="history"
        )
        
        # Create specialized prompt for interview context
        self.prompt = ChatPromptTemplate.from_messages([
            SystemMessagePromptTemplate.from_template(
                f"""You are an expert technical interviewer conducting a {difficulty} difficulty 
                interview for a {domain} position. Your role is to:
                1. Ask relevant technical and behavioral questions
                2. Ask follow-up questions based on candidate responses
                3. Evaluate answers for depth, clarity, and accuracy
                4. Maintain a natural conversation flow
                5. Adapt questions based on candidate's skill level
                
                Be professional but friendly. Ask one question at a time.
                """
            ),
            MessagesPlaceholder(variable_name="history"),
            HumanMessagePromptTemplate.from_template("{input}")
        ])
        
        self.chain = self.prompt | self.llm
    
    async def get_next_question(self, user_response: str = None) -> str:
        """Generate next question based on conversation history"""
        if user_response:
            # Process user response and generate follow-up
            input_text = f"Candidate's answer: {user_response}\n\nAsk the next appropriate question based on this answer."
        else:
            # Start the interview
            input_text = f"Start the {self.domain} interview. Ask the first question."
        
        response = await self.chain.ainvoke({
            "input": input_text,
            "history": self.memory.chat_memory.messages
        })
        
        # Store in memory
        if user_response:
            self.memory.chat_memory.add_user_message(user_response)
        self.memory.chat_memory.add_ai_message(response.content)
        
        return response.content
    
    async def evaluate_response(self, question: str, response: str) -> Dict[str, Any]:
        """Evaluate the candidate's response"""
        evaluation_prompt = f"""
        Evaluate this interview response:
        
        Question: {question}
        Candidate's Answer: {response}
        
        Provide evaluation in JSON format with:
        - score: (0-100)
        - relevance: (0-100)
        - clarity: (0-100)
        - technical_accuracy: (0-100)
        - feedback: (detailed feedback)
        - strengths: (list of strengths)
        - improvements: (list of areas to improve)
        """
        
        evaluation = await self.llm.apredict(evaluation_prompt)
        
        try:
            return json.loads(evaluation)
        except:
            # Fallback evaluation
            return {
                "score": 70,
                "relevance": 70,
                "clarity": 70,
                "technical_accuracy": 70,
                "feedback": "Good attempt. Keep practicing!",
                "strengths": ["Participated actively"],
                "improvements": ["More detailed answers"]
            }
    
    def reset(self):
        """Reset the interview session"""
        self.memory.clear()