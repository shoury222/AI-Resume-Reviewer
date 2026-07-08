from fastapi import FastAPI, UploadFile, File
from utils.parser import extract_text_from_pdf
from services.gemini_service import analyze_resume
from models.schemas import ResumeAnalysis
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Resume Reviewer",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {"message": "AI Resume Reviewer API"}

from services.gemini_service import analyze_resume

from fastapi import Form

@app.post("/upload", response_model=ResumeAnalysis)
async def upload_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):

    if file.content_type != "application/pdf":
        return {"error": "Please upload a PDF resume."}

    contents = await file.read()

    resume_text = extract_text_from_pdf(contents)

    analysis = analyze_resume(
        resume_text,
        job_description
    )

    return analysis