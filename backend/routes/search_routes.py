from fastapi import APIRouter
from models.question_models import SearchRequest
from services.qdrant_service import search_questions
from services.jd_parser_service import parse_job_description

router = APIRouter()

@router.post("/query")
def search(request: SearchRequest):

    parsed = parse_job_description(request.job_description)

    if "error" in parsed:
        return {"error": parsed["raw_output"]}

    tech_stack = parsed.get("tech_stack", [])

    # Fallback if parser fails
    if tech_stack:
        terms = tech_stack
    else:
        terms = request.job_description.replace(",", " ").split()

    # Remove duplicates in terms
    terms = list(set([t.strip() for t in terms if t.strip()]))

    per_term_limit = 30   # how many per tech
    combined_results = []
    found_any_match = False

    for term in terms:
        term_results = search_questions(query_text=term, top_k=per_term_limit)
        
        # Only include results with good relevance score (0.4+)
        # This ensures we only get actually related questions
        relevant_results = [r for r in term_results if r.get("score", 0) >= 0.4]
        
        if relevant_results:
            found_any_match = True
            combined_results.extend(relevant_results)

    # Deduplicate by question text
    unique = {}
    for r in combined_results:
        unique[r["question"]] = r

    final_results = list(unique.values())

    # Sort by score descending
    final_results = sorted(
        final_results,
        key=lambda x: x["score"],
        reverse=True
    )

    return {
        "type": "retrieved",
        "parsed_jd": parsed,
        "questions": final_results,
        "generated": [],
        "found_match": found_any_match
    }
