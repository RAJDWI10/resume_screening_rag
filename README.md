📄 Resume Screening Tool (RAG)

An AI-powered Resume Screening Tool built using FastAPI + React, designed to analyze resumes against job descriptions and generate an instant match score, strengths, and gaps.
This project follows a RAG-style pipeline and is suitable for technical assessments and demos.

🎯 Features

Upload Resume (PDF)

Upload Job Description (PDF)

Extract text from PDFs

Calculate match score

Display:

Match percentage

Strengths

Gaps

React frontend + FastAPI backend

Runs fully on localhost

🧠 Tech Stack
Backend

Python 3.10+

FastAPI

Uvicorn

PyPDF

Frontend

React 18

Fetch API

📁 Project Structure
resume_screening_rag/
│
├── backend/
│   ├── app/
│   │   └── main.py        # FastAPI backend
│   ├── venv/              # Python virtual environment
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   └── App.js         # React UI
│   ├── package.json
│   └── node_modules/
│
└── README.md
🚀 How to Run the Project (Step-by-Step)
✅ Prerequisites

Make sure you have:

Python 3.10 or 3.11

Node.js 18+

npm

Check versions:

python --version
node --version
npm --version
▶️ Start Backend (FastAPI)
1️⃣ Open PowerShell (Terminal 1)
cd C:\Users\Raj\Desktop\resume_screening_rag\backend
2️⃣ Activate virtual environment
.\venv\Scripts\Activate.ps1

You should see:

(venv)
3️⃣ Install dependencies (first time only)
python -m pip install -r requirements.txt
4️⃣ Run backend server
python -m uvicorn app.main:app --reload
5️⃣ Verify backend

Open browser:

http://127.0.0.1:8000/docs

You should see FastAPI Swagger UI.

▶️ Start Frontend (React)
1️⃣ Open PowerShell (Terminal 2)
cd C:\Users\Raj\Desktop\resume_screening_rag\frontend
2️⃣ Install dependencies (first time only)
npm install
3️⃣ Start React app
npm start
4️⃣ Verify frontend

Browser opens automatically:

http://localhost:3000
🧪 How to Use the App

Open http://localhost:3000

Upload:

Resume PDF

Job Description PDF

Click Upload & Analyze

View:
Match score
Strengths
Gaps



🏗️ Project Architecture – Resume Screening Tool (RAG)
High-Level Architecture
User (Browser)
     │
     ▼
React Frontend (localhost:3000)
     │  HTTP (multipart/form-data)
     ▼
FastAPI Backend (localhost:8000)
     │
     ├── PDF Parsing
     │── Text Processing
     │── Resume–JD Comparison
     │
     ▼
Analysis Result (JSON)
     │
     ▼
React UI (Match Report)
🔹 Architecture Components Explained
1️⃣ Frontend Layer (React)

Responsibility

User interaction

File upload

Display analysis result

Key Tasks

Accept Resume PDF

Accept Job Description PDF

Send both files to backend via fetch

Render:

Match percentage

Strengths

Gaps

Tech

React 18

Fetch API

Runs on http://localhost:3000

2️⃣ API Layer (FastAPI)

Responsibility

Acts as the communication bridge

Handles file uploads

Controls business logic

Key Endpoint

POST /upload
Content-Type: multipart/form-data

Why FastAPI?

High performance

Automatic validation

Swagger docs (/docs)

Async-ready

3️⃣ Document Processing Layer

Responsibility

Convert PDFs into raw text

Flow

PDF File → PyPDF → Extracted Text

Handled Files

Resume PDF

Job Description PDF

4️⃣ Analysis / RAG Logic Layer

Current Logic

Keyword-based comparison

Skill overlap detection

Missing skill identification

Process

Resume Text
      │
      ├── Skill Extraction
      │
Job Description Text
      │
      ├── Required Skills
      │
      ▼
Comparison Engine

Output

Match score (%)

Strengths (matched skills)

Gaps (missing skills)

⚠️ Note:
This project follows a RAG-style pipeline.
Vector embeddings and LLM reasoning can be added later.

5️⃣ Response Layer

Backend sends a structured JSON:

{
  "match_score": 72,
  "strengths": ["Python", "FastAPI", "React"],
  "gaps": ["Docker", "Kubernetes"]
}

Frontend consumes this and renders the final report.

🧠 Why This Architecture Works Well

✔ Separation of concerns
✔ Scalable
✔ Easy to extend into full RAG
✔ Suitable for production & interviews
✔ Backend and frontend independently deployable

🔮 Future Architecture Upgrade (True RAG)
Resume + JD
     │
Text Chunking
     │
Vector Embeddings
     │
Vector Database (FAISS / Chroma)
     │
Retriever
     │
LLM (Groq / OpenAI)
     │
Explainable Match Report

