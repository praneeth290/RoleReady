from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.search_routes import router as search_router
from routes.question_routes import router as question_router

app = FastAPI(title="RoleReady API")

# ✅ Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search_router, prefix="/api")
app.include_router(question_router, prefix="/api")

@app.get("/")
def root():
    return {"message": "RoleReady backend is running"}
