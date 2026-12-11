# Final-Project-AWB
TaskFlow is a full-stack task manager I built alone, as I found no teammate. The Vue.js 3 front-end uses components, Vue Router and a Pinia store; the Node.js/Express back-end provides a REST API with validation and JSON storage. Users add, edit, complete, filter and delete tasks, with priorities and live stats, in a responsive HTML/CSS interface.

# TaskFlow

TaskFlow is a full-stack task management web application built as the final project of the Vue.js and Node.js course.

## Team

This project was completed individually by **Camille Picou**, as I was not able to find a teammate. All the work in this repository (front-end, back-end, design and documentation) is my own.

## Tech Stack

| Layer | Technologies |
|---|---|
| Front-end | Vue.js 3, Vue Router, Pinia, Vite |
| Back-end | Node.js, Express |
| Design | HTML, responsive CSS |
| Storage | JSON file (`backend/data.json`) |

## Features

- View, add, edit, complete and delete tasks
- Three priority levels (low, medium, high) shown with colored badges
- Filter tasks by status (all, to do, done)
- Dashboard with live statistics (total, remaining, completed)
- Inline editing of a task title by double-clicking it
- Error messages when the API returns an error
- Responsive layout for desktop and mobile

## Project Structure

    backend/
      server.js          Express server and REST API
      data.json          Task storage
    frontend/
      src/
        views/           HomeView, TasksView, AboutView
        components/      TaskForm, TaskItem
        stores/tasks.js  Pinia store (state management)
        router.js        Vue Router configuration
        api.js           Helper for API requests
        style.css        Global responsive styles

## Getting Started

Requirements: Node.js 18 or later.

Start the back-end (first terminal):

    cd backend
    npm install
    npm start

The API runs at http://localhost:3001.

Start the front-end (second terminal):

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Vite proxies every `/api` request to the back-end, so both servers must be running.

To create a production build of the front-end: `npm run build` in the `frontend` folder.

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | List all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a task (`title`, optional `priority`) |
| PUT | /api/tasks/:id | Update `title`, `priority` and/or `completed` |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/stats | Get total, completed and remaining counts |

Status codes: 200 and 201 on success, 204 after a deletion, 400 for invalid data, 404 when a task does not exist.

Example:

    curl -X POST -H "Content-Type: application/json" \
      -d '{"title":"Write the report","priority":"high"}' \
      http://localhost:3001/api/tasks

## Pages

- `/` : home page with statistics
- `/tasks` : task list with form, filters and actions
- `/about` : short presentation of the project
