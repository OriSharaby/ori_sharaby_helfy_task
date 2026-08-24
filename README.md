# Task Manager

## Setup and Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## How to Run Frontend and Backend

Run the backend and frontend at the same time in two terminals.

Backend:

```bash
cd backend
npm start
```

Runs on `http://localhost:4000`.

Frontend:

```bash
cd frontend
npm start
```

Runs on `http://localhost:3000`.

## API Documentation

Base URL: `http://localhost:4000`

### GET /api/tasks

Returns all tasks. Success: `200`.

### POST /api/tasks

Creates a new task. Success: `201`. Errors: `400` for invalid input.

Example body:

```json
{
  "title": "Task1",
  "description": "Create task",
  "priority": "high"
}
```

### PUT /api/tasks/:id

Updates an existing task. Success: `200`. Errors: `400` / `404`.

Example body:

```json
{
  "title": "Task1",
  "description": "Create task",
  "priority": "medium",
  "completed": false
}
```

### DELETE /api/tasks/:id

Deletes a task. Success: `204`. Errors: `400` / `404`.

### PATCH /api/tasks/:id/toggle

Toggles task completion. Success: `200`. Errors: `400` / `404`.

## Assumptions / Design Decisions

- Tasks are stored in an in-memory array because a database was not required.
- Filtering is done on the client because the API has no filter endpoints.
- API calls use `fetch` to avoid extra dependencies.
- The endless carousel is built with React, JavaScript, and CSS, without an external carousel library.
- The project keeps a simple structure because the assignment is small.

## Time Spent

- Backend: ~1 hour
- Frontend CRUD / filtering: ~2 hours
- Carousel: ~30 minutes
- Styling / testing / final fixes: ~30 minutes
