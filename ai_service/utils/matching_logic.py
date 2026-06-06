def calculate_match_score(target_item_id: str, similar_items: list) -> list:
    """
    Applies the custom matching formula:
    40% Image Similarity
    40% Description Similarity
    20% Metadata Similarity
    
    Note: Since our CLIP embedding combines both Image and Description natively 
    into a single vector space, the `base_score` from FAISS already inherently 
    represents an 80% (Image + Description) similarity.
    
    We will calculate a metadata similarity to make up the final 20%.
    """
    refined_matches = []
    
    # In a real scenario, we would fetch target item metadata from DB
    # Here we assume base_score (from 0 to 1) is the 80% weight.
    
    for item in similar_items:
        base_similarity = item['base_score']
        
        # Calculate metadata similarity (Category, Location, etc.)
        # Dummy logic: if category matches +10%, if location matches +10%
        # This requires passing target metadata to this function, but we simplify for now.
        metadata_score = 0.5 # Default middle score
        
        # Final Score = (Base CLIP Score * 0.8) + (Metadata Score * 0.2)
        # Assuming base_similarity is bounded between 0 and 1
        normalized_base = max(0, min(1, base_similarity))
        final_score = (normalized_base * 0.8) + (metadata_score * 0.2)
        
        refined_matches.append({
            "item_id": item["item_id"],
            "confidenceScore": final_score,
            "status": "pending"
        })
        
    # Sort by confidence score descending
    refined_matches.sort(key=lambda x: x['confidenceScore'], reverse=True)
    return refined_matches
