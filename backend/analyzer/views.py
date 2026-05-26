from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Resume
from .serializers import ResumeSerializer
import PyPDF2
import docx

def extract_text(file):
    if file.name.endswith('.pdf'):
        reader = PyPDF2.PdfReader(file)
        return " ".join([page.extract_text() or "" for page in reader.pages])
    
    elif file.name.endswith('.docx'):
        doc = docx.Document(file)
        return " ".join([para.text for para in doc.paragraphs])
    
    return ""

def analyze_resume(text):
    skills_db = ["python", "django", "react", "sql", "java"]
    
    found_skills = [skill for skill in skills_db if skill in text.lower()]
    missing_skills = list(set(skills_db) - set(found_skills))
    
    score = int((len(found_skills) / len(skills_db)) * 100)
    
    return {
        "score": score,
        "skills": found_skills,
        "missing_skills": missing_skills,
        "suggestions": ["Add more projects", "Improve experience section"]
    }

@api_view(['POST'])
def upload_resume(request):
    file = request.FILES['file']
    resume = Resume.objects.create(file=file)
    
    text = extract_text(file)
    result = analyze_resume(text)
    
    return Response(result)