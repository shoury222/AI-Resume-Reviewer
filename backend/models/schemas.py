from pydantic import BaseModel

class ResumeAnalysis(BaseModel):
    ats_score: int
    job_match: int
    matching_skills: list[str]
    missing_skills: list[str]
    strengths: list[str]
    weaknesses: list[str]
    improved_summary: str
    interview_questions: list[str]