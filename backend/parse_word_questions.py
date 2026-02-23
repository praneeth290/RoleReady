import re
import json

INPUT_FILE = "data/INTERVIEW QUESTIONS.12.txt"
OUTPUT_FILE = "data/interview_questions_cleaned.json"


def classify_domain(question: str) -> str:
    q = question.lower()

    if any(word in q for word in ["design", "architecture", "scalable", "system"]):
        return "system_design"

    if any(word in q for word in ["project", "agile", "challenge", "role", "experience", "team"]):
        return "behavioral"

    return "backend"

def detect_tech_tags(question: str):
    q = question.lower()
    tags = []

    # Explicit tech keywords
    tech_keywords = [
        "python", "django", "flask", "postgresql",
        "mysql", "aws", "rest", "api",
        "docker", "kubernetes", "microservices"
    ]

    for tech in tech_keywords:
        if tech in q:
            tags.append(tech)

    # Python concept keywords (implicit detection)
    python_concepts = [
        "decorator", "generator", "list comprehension",
        "tuple", "dictionary", "gil",
        "async", "await", "lambda",
        "kwargs", "args", "keyword arguments",
        "exception handling"
    ]

    for concept in python_concepts:
        if concept in q:
            if "python" not in tags:
                tags.append("python")

    return tags



def extract_questions():
    questions = []
    current_company = "unknown"
    current_experience = "mid"

    with open(INPUT_FILE, "r", encoding="cp1252") as f:
        lines = f.readlines()

    for line in lines:
        text = line.strip()

        if not text:
            continue

        # Detect company line
        if "Company Name:" in text:
            match = re.search(r"Company Name:\s*(.*?)\s*\[(.*?)\]", text)
            if match:
                current_company = match.group(1).strip()
                years = match.group(2)

                if "1" in years or "2" in years:
                    current_experience = "junior"
                elif "3" in years or "4" in years:
                    current_experience = "mid"
                else:
                    current_experience = "senior"

            continue

        # Skip small lines
        if len(text) < 8:
            continue

        # Detect question-like lines
        if text.endswith("?") or text[0].isdigit() or text.startswith("-"):

            clean_question = re.sub(r"^\d+[\).\s-]*", "", text).strip()

            questions.append({
                "question": clean_question,
                "domain": classify_domain(clean_question),
                "experience_level": current_experience,
                "tech_tags": detect_tech_tags(clean_question),
                "source": current_company
            })

    return questions


def main():
    extracted = extract_questions()

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump({"questions": extracted}, f, indent=2)

    print(f"Extracted {len(extracted)} questions.")
    print(f"Saved to {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
