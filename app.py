from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="FastAPI + TypeScript POC")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NoteCreate(BaseModel):
    title: str
    message: str

class Note(NoteCreate):
    id: int

notes: List[Note] = []
next_id = 1

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/notes", response_model=List[Note])
def get_notes():
    return notes

@app.post("/notes", response_model=Note, status_code=201)
def create_note(note: NoteCreate):
    global next_id
    new_note = Note(id=next_id, title=note.title, message=note.message)
    notes.append(new_note)
    next_id += 1
    return new_note