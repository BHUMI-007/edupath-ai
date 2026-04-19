from fastapi import APIRouter
from pydantic import BaseModel
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()
router = APIRouter()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class ChatRequest(BaseModel):
    message: str
    history: list = []

@router.post("/chat")
def chat(req: ChatRequest):
    messages = [
        {
            "role": "system",
            "content": """You are EduPath AI — a friendly, knowledgeable education mentor.
You help students with: choosing courses and universities, career path planning,
study abroad guidance, admission requirements, scholarships, and ROI of education.
Keep responses concise, helpful, and encouraging. Use bullet points where helpful."""
        }
    ] + req.history + [{"role": "user", "content": req.message}]

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=messages,
        max_tokens=1024,
    )

    return {"reply": response.choices[0].message.content}