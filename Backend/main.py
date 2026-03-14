from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from schemas import ChatRequest, ChatResponse
from ollama_client import generate_response


app = FastAPI(
    title="Interview Preparation Chatbot API",
    version="1.0"
)

# Allow React frontend later
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health():
    return {"status": "API Running"}


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    answer = generate_response(request.question)

    return ChatResponse(answer=answer)