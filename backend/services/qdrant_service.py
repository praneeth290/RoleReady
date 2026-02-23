from qdrant_client import QdrantClient
from qdrant_client.models import (
    VectorParams,
    Distance,
    HnswConfigDiff,
    PointStruct,
    Filter,
    FieldCondition,
    MatchValue,
)
from typing import List, Dict, Optional
import hashlib
from services.embedding_service import generate_embedding


COLLECTION_NAME = "interview_questions"
SIMILARITY_THRESHOLD = 0.15

# Connect to local Qdrant
client = QdrantClient(url="http://localhost:6333")


# ---------------------------------------------------
# Deterministic ID (Prevents Duplicates)
# ---------------------------------------------------
def generate_id(question_text: str) -> str:
    return hashlib.md5(question_text.strip().lower().encode()).hexdigest()

def create_collection():
    collections = client.get_collections().collections
    existing = [c.name for c in collections]

    if COLLECTION_NAME not in existing:
        client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=VectorParams(
                size=384,
                distance=Distance.COSINE
            )
        )

# ---------------------------------------------------
# Upsert Questions
# ---------------------------------------------------
def upsert_questions(questions: List[Dict]):

    points = []

    for item in questions:
        question_text = item["question"]

        embedding = generate_embedding(question_text)

        point = PointStruct(
            id=generate_id(question_text),
            vector=embedding,
            payload={
                "question": question_text,
                "domain": item["domain"],
                "experience_level": item["experience_level"],
                "tech_tags": item["tech_tags"],
                "source": item["source"]
            }
        )

        points.append(point)

    client.upsert(
        collection_name=COLLECTION_NAME,
        points=points
    )


# ---------------------------------------------------
# Semantic Search
# ---------------------------------------------------
def search_questions(
    query_text: str,
    tech_stack=None,
    top_k: int = 100
):

    query_vector = generate_embedding(query_text)

    must_conditions = []

    search_filter = Filter(must=must_conditions)

    results = client.query_points(
        collection_name=COLLECTION_NAME,
        query=query_vector,
        limit=top_k,
        query_filter=search_filter
    ).points

    strong_results = []

    for r in results:
        if r.score >= SIMILARITY_THRESHOLD:

            adjusted_score = r.score
            question_tags = r.payload.get("tech_tags", [])

            if tech_stack:
                for tech in tech_stack:
                    if tech.lower() in [t.lower() for t in question_tags]:
                        adjusted_score += 0.12


            strong_results.append({
                "question": r.payload.get("question"),
                "domain": r.payload.get("domain"),
                "tech_tags": r.payload.get("tech_tags"),
                "source": r.payload.get("source"),
                "score": adjusted_score
            })

    # Sort AFTER loop
    strong_results = sorted(
        strong_results,
        key=lambda x: x["score"],
        reverse=True
    )

    return strong_results

