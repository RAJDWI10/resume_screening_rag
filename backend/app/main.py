from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def extract_text(file):
    reader = PdfReader(file)
    text = ""
    for page in reader.pages:
        if page.extract_text():
            text += page.extract_text()
    return text.lower()

def calculate_match(resume_text, jd_text):
    resume_words = set(resume_text.split())
    jd_words = set(jd_text.split())
    if not jd_words:
        return 0
    score = len(resume_words & jd_words) / len(jd_words)
    return round(score * 100, 2)

@app.post("/upload")
async def upload_and_analyze(
    resume: UploadFile = File(...),
    jd: UploadFile = File(...)
):
    resume_text = extract_text(resume.file)
    jd_text = extract_text(jd.file)

    match_score = calculate_match(resume_text, jd_text)

    return {
        "match_score": match_score,
        "strengths": "Basic keyword overlap detected",
        "gaps": "Advanced analysis pending",
    }