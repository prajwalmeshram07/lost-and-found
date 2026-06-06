import torch
from sentence_transformers import SentenceTransformer
import numpy as np
from PIL import Image
import requests
from io import BytesIO

print("Initializing SentenceTransformer for FAISS vector generation...")
vectorizer = SentenceTransformer('all-MiniLM-L6-v2')

print("Skipping MiniCPM-o-2_6-int4 Omnimodal Model initialization to speed up startup...")
model = None
tokenizer = None

def generate_embedding(description: str, image_url: str = None) -> np.ndarray:
    """
    Two-step pipeline:
    1. If an image is provided and MiniCPM is loaded, use MiniCPM-o to perform Visual Question Answering 
       and generate a highly detailed textual semantic description of the image.
    2. Pass the combined (user description + AI generated description) into the lightweight 
       SentenceTransformer to generate the dense 1D vector required by FAISS.
    """
    detailed_text = description

    if image_url and model and tokenizer:
        try:
            print(f"Downloading image from {image_url} for MiniCPM analysis...")
            # Note: For local storage URLs (e.g. http://localhost:5000/uploads/...), this will fetch locally
            response = requests.get(image_url)
            image = Image.open(BytesIO(response.content)).convert('RGB')
            
            prompt = "Describe this item in extreme detail, focusing on brand, color, condition, and any unique distinguishing features."
            
            # MiniCPM-o chat interface (typical for openbmb models)
            msgs = [{'role': 'user', 'content': [image, prompt]}]
            
            res = model.chat(
                image=None,
                msgs=msgs,
                tokenizer=tokenizer,
                sampling=True,
                temperature=0.7,
                stream=False
            )
            
            ai_description = res if isinstance(res, str) else res[0]
            print(f"MiniCPM Output: {ai_description}")
            
            # Combine the user's description with the AI's deep visual analysis
            detailed_text = f"{description}. Visual Analysis: {ai_description}"
            
        except Exception as e:
            print(f"Error processing image with MiniCPM: {e}")

    # Generate the actual FAISS vector using the fast text embedder
    text_emb = vectorizer.encode(detailed_text)
    
    # Normalize the vector for cosine similarity
    normalized_emb = text_emb / np.linalg.norm(text_emb)
    
    return normalized_emb
