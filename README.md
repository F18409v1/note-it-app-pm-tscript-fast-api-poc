# note-it-app-pm-tscript-fast-api-poc
A very beginner-friendly app for learning both is a small “notes app”:  the backend stores notes in memory with FastAPI the frontend sends notes to the backend with TypeScript the flow is simple: type a note → save it → see it appear

# Tech stacks concepts covered 

**FastAPI basics:

app creation
route decorators
request and response models
simple in-memory data
**TypeScript basics:

interfaces
async/await
fetch API
DOM manipulation


# App build and runniong steps

Backend 
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload

Frontend

Open a second terminal:

cd frontend
npm install
npm run build

Then serve the frontend files:

cd frontend
python -m http.server 8080

# Acess App 

Open:

API docs: http://127.0.0.1:8000/docs
Frontend: http://127.0.0.1:8080

