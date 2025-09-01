
"""
FastAPI backend for a chatbot using a free Hugging Face LLM.
Exposes a /chat endpoint for message exchange.
"""


import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Allow CORS for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5000", "http://127.0.0.1:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Ollama local API endpoint and model name
OLLAMA_API_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama2"  # Change to your preferred model if needed


class ChatRequest(BaseModel):
    """Request model for chatbot input message."""
    message: str


class ChatResponse(BaseModel):
    """Response model for chatbot output message."""
    response: str

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    """Endpoint to handle chat messages and return LLM responses."""
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": request.message,
        "stream": False
    }
    try:
        resp = requests.post(OLLAMA_API_URL, json=payload, timeout=60)
        resp.raise_for_status()
        data = resp.json()
        # Ollama returns the response in the 'response' key
        if "response" in data:
            return ChatResponse(response=data["response"].strip())
        return ChatResponse(response=str(data))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) from e
