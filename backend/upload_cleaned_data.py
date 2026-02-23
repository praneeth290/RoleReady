import json
import requests

API_URL = "http://127.0.0.1:8000/upload"
DATA_FILE = "data/interview_questions_cleaned.json"

def main():
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    print(f"Uploading {len(data['questions'])} questions...")

    response = requests.post(API_URL, json=data)

    print("Status Code:", response.status_code)
    print("Response:", response.json())

if __name__ == "__main__":
    main()
