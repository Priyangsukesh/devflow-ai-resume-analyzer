from fastapi import FastAPI, UploadFile, File
from pypdf import PdfReader
from analyzer import analyze_resume
from fastapi.middleware.cors import CORSMiddleware
import tempfile

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Resume Analyzer Backend Running"
    }

@app.post("/extract")
async def extract_pdf(file: UploadFile = File(...)):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp_file:
        content = await file.read()
        temp_file.write(content)

        reader = PdfReader(temp_file.name)

        text = ""

        for page in reader.pages:
            extracted = page.extract_text()

            if extracted:
                text += extracted + "\n"
    result = analyze_resume(text)

    return result