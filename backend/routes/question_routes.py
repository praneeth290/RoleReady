from fastapi import APIRouter
from models.question_models import UploadRequest
from services.qdrant_service import upsert_questions
from services.qdrant_service import upsert_questions, create_collection

router = APIRouter()

@router.post("/upload")
def upload_questions(request: UploadRequest):
    create_collection()
    formatted = []

    for q in request.questions:
        formatted.append({
            "question": q["question"],
            "domain": q["domain"],
            "experience_level": q["experience_level"],
            "tech_tags": q.get("tech_tags", []),
            "source": q["source"]
        })

    upsert_questions(formatted)

    return {"message": f"{len(formatted)} questions uploaded successfully"}
