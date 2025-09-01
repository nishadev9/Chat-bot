# Chatbot Application

This chatbot application consists of a FastAPI backend and a React frontend integrated into the host MFE application.

## Backend Setup (FastAPI + Ollama)

### Prerequisites
1. **Install Python 3.8+**
2. **Install Ollama** (for local LLM)
   - Download from: https://ollama.ai/
   - Install the `llama2` model: `ollama pull llama2`

### Running the Backend

1. Navigate to the backend directory:
   ```bash
   cd packages/host/backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the FastAPI server:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```
   
   Or use the startup script:
   ```bash
   ./start_backend.sh
   ```

The backend will be available at `http://localhost:8000`

### API Endpoints
- `GET /health` - Health check endpoint
- `POST /chat` - Send a message to the chatbot
  - Request body: `{"message": "Your message here"}`
  - Response: `{"response": "Bot response here"}`

## Frontend Setup

The frontend components are already integrated into the host React application:

1. Navigate to the host directory:
   ```bash
   cd packages/host
   ```

2. Install dependencies (if not already done):
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm run dev
   ```

The frontend will be available at `http://localhost:5174`

## Features

- **ChatBot Interface**: Located in the left panel
- **Graph Integration**: Type "graph" in the chat to load remote graph components
- **Remote Reference Management**: Right panel shows remote components
- **Real-time Chat**: Communicates with the FastAPI backend for AI responses

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React Host    │───▶│  FastAPI Backend │───▶│     Ollama      │
│   (Frontend)    │    │   (Port 8000)    │    │   (Port 11434)  │
│  (Port 5174)    │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## File Structure

```
packages/host/
├── backend/
│   ├── main.py              # FastAPI application
│   └── requirements.txt     # Python dependencies
├── src/
│   ├── components/
│   │   ├── ChatBot.jsx      # Main chatbot component
│   │   ├── Chat.jsx         # Chat UI component
│   │   ├── ChatWindow.jsx   # Chat message display
│   │   ├── GraphMFERemote.jsx # Remote graph loader
│   │   ├── RemoteReferenceManagement.jsx # Placeholder component
│   │   └── ChatBot.css      # Chatbot styling
│   └── App.jsx              # Main application layout
└── frontend/                # Backup of frontend components
```

## Troubleshooting

1. **Backend not responding**: Make sure Ollama is running and the `llama2` model is installed
2. **CORS errors**: Check that the FastAPI CORS middleware includes your frontend URL
3. **Remote components not loading**: Ensure the remote MFE is running on the expected port
