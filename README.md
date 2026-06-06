# Smart Lost & Found System 🕵️‍♂️✨

An advanced, AI-powered Lost & Found platform designed to intelligently match lost items with found reports using state-of-the-art Machine Learning models and a sleek, modern interface.

## 🚀 Key Features

* **Neural Engine Matching**: Uses `SentenceTransformer` (all-MiniLM-L6-v2) and **FAISS** to instantly compare uploaded items and calculate semantic similarity (Color, Brand, Proximity).
* **AI Image Auto-Fill** *(Beta)*: Automatically extracts category, color, and distinctive features directly from uploaded images.
* **Smart Dashboard**: A dynamic React dashboard visualizing your matches, confidence scores, and system analytics.
* **Real-time Notifications**: Socket.io integration to instantly alert users when a high-confidence match is detected.
* **Fraud Detection & Trust Scoring**: Advanced algorithms to track user reputation and assign risk scores to suspicious reports.

## 🛠️ Technology Stack

* **Frontend**: React, Vite, TailwindCSS (Dynamic UI, Glassmorphism design)
* **Backend**: Node.js, Express.js, MongoDB (Mongoose)
* **AI Microservice**: Python, FastAPI, HuggingFace Transformers, FAISS
* **Authentication**: JWT & Bcrypt

## 📁 Project Structure

* `/frontend`: React application containing pages like `MatchDashboard`, `ReportItem`, `AdminDashboard`.
* `/backend`: Node.js Express server handling API routing, MongoDB schemas (`LostItem`, `FoundItem`, `Match`, `FraudAnalysis`), and user authentication.
* `/ai_service`: Python FastAPI application hosting the semantic search engine.

## ⚙️ How to Run Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
*(Runs on port 5000)*

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
*(Runs on port 5173)*

### 3. Start the AI Engine
```bash
cd ai_service
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*(Runs on port 8000)*

## 🧠 AI Integration Details
The system utilizes a 384-dimensional vector space to plot lost and found items. When a new item is reported, its metadata (Title + Description) is passed through a transformer model and searched against a high-speed FAISS index to find nearest neighbors, enforcing a strict 75%+ confidence threshold before generating a match.
