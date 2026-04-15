# QueryLens

QueryLens is a document question-answering application organized as a single repository with a React frontend and a Node.js backend. Users can upload a PDF, ask questions about its contents, and receive answers generated through a retrieval-based LLM pipeline.

## Repository Structure

```text
QueryLens/
├─ frontend/   # React client
├─ backend/    # Express + LangChain API
├─ README.md
└─ .gitignore
```

## Tech Stack

- Frontend: React, Ant Design, Axios
- Backend: Node.js, Express, Multer, LangChain
- AI workflow: PDF loading, text splitting, embeddings, retrieval QA

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000`.

### Backend

```bash
cd backend
npm install
npm start
```

The backend runs on `http://localhost:5001`.

## Environment Variables

- Frontend variables are documented in `frontend/.env.example`
- Backend variables are documented in `backend/.env.example`

## Features

- Upload PDF documents
- Ask natural-language questions about uploaded files
- Retrieve context from document chunks before generating answers
- Render a running question-and-answer history in the UI
