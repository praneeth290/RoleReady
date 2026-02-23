from sentence_transformers import SentenceTransformer
import numpy as np

# Load model once when service starts
model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


def generate_embedding(text: str) -> list[float]:
    embedding = model.encode(text)
    embedding = embedding / np.linalg.norm(embedding)
    return embedding.tolist()
