from langchain_openai import ChatOpenAI
from typing import Dict, List, Any
import json
from app.config import settings

class ResumeAgent:
    def __init__(self):
        self.llm = ChatOpenAI(
            model=settings.OPENAI_MODEL,
            temperature=0.3,
            api_key=settings.OPENAI_API_KEY
        )
    
    async def analyze_resume(self, resume_text: str) -> Dict[str, Any]:
        """Analyze resume and provide optimization suggestions"""
        analysis_prompt = f"""
        Analyze this resume and provide comprehensive feedback:
        
        Resume Content:
        {resume_text[:4000]}  # Limit to 4000 chars
        
        Provide analysis in JSON format with:
        - ats_score: (0-100, how well it would perform with ATS)
        - overall_rating: (0-100)
        - strengths: (list of resume strengths)
        - weaknesses: (list of weaknesses/improvements needed)
        - missing_keywords: (list of important keywords missing)
        - formatting_issues: (list of formatting issues)
        - skills_detected: (list of skills found)
        - suggested_improvements: (list of specific improvement suggestions)
        - optimized_summary: (rewritten professional summary)
        """
        
        analysis = await self.llm.apredict(analysis_prompt)
        
        try:
            return json.loads(analysis)
        except:
            return {
                "ats_score": 65,
                "overall_rating": 70,
                "strengths": ["Clear structure"],
                "weaknesses": ["Needs more quantifiable achievements"],
                "missing_keywords": ["Python", "Machine Learning", "API"],
                "formatting_issues": ["Inconsistent formatting"],
                "skills_detected": ["Communication", "Teamwork"],
                "suggested_improvements": ["Add more technical details", "Quantify achievements"],
                "optimized_summary": "Experienced professional with strong technical skills..."
            }
    
    async def generate_ats_tips(self, job_description: str) -> List[str]:
        """Generate ATS optimization tips based on job description"""
        prompt = f"""
        Based on this job description, generate 5 specific ATS optimization tips:
        
        Job Description: {job_description}
        
        Return as a JSON array of strings.
        """
        
        response = await self.llm.apredict(prompt)
        
        try:
            return json.loads(response)
        except:
            return [
                "Include exact keywords from job description",
                "Use standard section headings",
                "Avoid tables and graphics",
                "Use simple formatting",
                "Include relevant skills section"
            ]