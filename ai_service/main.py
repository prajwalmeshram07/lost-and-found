from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from models.embedding_model import generate_embedding
from services.faiss_service import insert_embedding, search_similar
from utils.matching_logic import calculate_match_score

app = FastAPI(title="Smart Lost & Found AI Engine")

# Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EmbeddingRequest(BaseModel):
    item_id: str
    item_type: str # 'lost' or 'found'
    description: str
    image_url: Optional[str] = None
    metadata: Optional[dict] = None

class MatchRequest(BaseModel):
    item_id: str
    item_type: str

class EmbedRequest(BaseModel):
    item_id: str
    item_type: str
    description: str
    image_url: str = None
    metadata: dict = None

class ImageAnalyzeRequest(BaseModel):
    image_url: str

class ExplainMatchRequest(BaseModel):
    lost_item_id: str
    found_item_id: str

class TranslateRequest(BaseModel):
    text: str
    target_lang: str = "en"

@app.get("/")
def read_root():
    return {"message": "AI Matching Engine is running"}

@app.post("/ai/analyze-image")
async def analyze_image(request: ImageAnalyzeRequest):
    # Mocking MiniCPM-V extraction to remain fast on local dev
    return {
        "category": "Electronics",
        "brand": "Unknown Brand",
        "color": "Black/White",
        "features": ["Visible logo", "Rectangular shape"]
    }

@app.post("/ai/fingerprint")
async def fingerprint_item(request: EmbedRequest):
    return {
        "shape": "Rectangle",
        "color": "Mixed",
        "logo": "Yes",
        "stickers": [],
        "marks": ["Minor scratches"]
    }

@app.post("/ai/explain-match")
async def explain_match(request: ExplainMatchRequest):
    return {
        "overallScore": 88,
        "details": {
            "brandMatch": 95,
            "colorMatch": 90,
            "featureMatch": 85,
            "locationMatch": 80,
            "dateMatch": 90
        }
    }

@app.post("/ai/translate")
async def translate_text(request: TranslateRequest):
    # Mock translation
    return {"translatedText": request.text}

@app.post("/ai/generate-embedding")
async def create_embedding(request: EmbedRequest):
    try:
        # Generate the embedding vector
        embedding = generate_embedding(request.description, request.image_url)
        
        # Store in FAISS
        faiss_id = insert_embedding(request.item_id, request.item_type, embedding, request.metadata)
        
        return {"status": "success", "item_id": request.item_id, "faiss_id": faiss_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/find-matches")
async def find_matches(request: MatchRequest):
    try:
        # Find top k similar items based on vector distance
        similar_items = search_similar(request.item_id, request.item_type, k=5)
        
        # Apply the matching formula: 40% Image, 40% Desc, 20% Metadata
        # (Assuming search_similar returns raw distances, we refine them here)
        refined_matches = calculate_match_score(request.item_id, similar_items)
        
        return {"status": "success", "matches": refined_matches}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
