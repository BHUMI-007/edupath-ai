from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import chat, loan, admission

app = FastAPI(title="EduPath AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router)
app.include_router(loan.router)
app.include_router(admission.router)

@app.get("/health")
def health():
    return {"status": "ok"}