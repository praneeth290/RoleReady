from pydantic import BaseModel
from typing import List
from pydantic import BaseModel
from typing import Optional, List

class InterviewQuestion(BaseModel):
    question: str
    domain: str
    experience_level: str
    tech_tags: List[str]
    source: str


# class UploadRequest(BaseModel):
#     questions: List[InterviewQuestion]
class UploadRequest(BaseModel):
    questions: List[dict]


class SearchRequest(BaseModel):
    job_description: str
    experience_level: Optional[str] = 'mid'
