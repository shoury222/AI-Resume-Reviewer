from services.gemini_service import analyze_resume

resume = """
John Doe

Python
FastAPI
Machine Learning
SQL
"""

print(analyze_resume(resume))