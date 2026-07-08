import os
import json

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("AQ.Ab8RN6IK7_p3jQqnrrpcgzGe18VVCzpdowi64TrITyZnazbNoA")
)


def analyze_resume(resume_text, job_description):

    prompt = f"""
You are an experienced ATS (Applicant Tracking System) and Senior Technical Recruiter.

Analyze the resume against the provided job description.

IMPORTANT:
- Compare every required skill in the job description with the resume.
- List ALL required skills that are NOT present in the resume.
- Do not guess.
- If a required skill is missing, include it in "missing_skills".
- If the resume already contains the skill, do not include it.
- If no skills are missing, return an empty list.

Return ONLY valid JSON in this exact format:

{{
  "ats_score": 0,
  "job_match": 0,
  "matching_skills": [],
  "missing_skills": [],
  "strengths": [],
  "weaknesses": [],
  "improved_summary": "",
  "interview_questions": []
}}

JOB DESCRIPTION:
{job_description}

RESUME:
{resume_text}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()

    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    return json.loads(text)