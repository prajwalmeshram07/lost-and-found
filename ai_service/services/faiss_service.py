import faiss
import numpy as np

EMBEDDING_DIM = 384 # all-MiniLM-L6-v2 outputs 384-dim vectors

index = faiss.IndexFlatIP(EMBEDDING_DIM)

# In-memory storage for development
id_mapping = {}
current_faiss_id = 0

def insert_embedding(item_id: str, item_type: str, embedding: np.ndarray, metadata: dict = None) -> int:
    global current_faiss_id
    
    vector = np.array([embedding]).astype('float32')
    index.add(vector)
    
    id_mapping[current_faiss_id] = {
        "item_id": item_id,
        "item_type": item_type,
        "metadata": metadata or {},
        "vector": embedding # Store vector for direct distance calculation if needed
    }
    
    faiss_id = current_faiss_id
    current_faiss_id += 1
    
    return faiss_id

def search_similar(item_id: str, item_type: str, k: int = 5) -> list:
    # Find the target embedding
    target_vector = None
    target_faiss_id = None
    
    for fid, data in id_mapping.items():
        if data["item_id"] == item_id:
            target_vector = data["vector"]
            target_faiss_id = fid
            break
            
    if target_vector is None:
        raise ValueError("Item embedding not found")
        
    vector = np.array([target_vector]).astype('float32')
    
    # We search more items since we need to filter by opposite type later
    distances, indices = index.search(vector, k * 5)
    
    results = []
    opposite_type = 'found' if item_type == 'lost' else 'lost'
    
    for i, fid in enumerate(indices[0]):
        if fid == -1 or fid == target_faiss_id:
            continue
            
        data = id_mapping[fid]
        
        # Only match lost with found
        if data["item_type"] == opposite_type:
            results.append({
                "faiss_id": int(fid),
                "item_id": data["item_id"],
                "item_type": data["item_type"],
                "metadata": data["metadata"],
                "base_score": float(distances[0][i]) # Cosine similarity score (0 to 1 ideally)
            })
            
            if len(results) >= k:
                break
                
    return results
