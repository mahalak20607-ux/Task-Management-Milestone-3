<img width="1837" height="751" alt="Screenshot 2026-12-16 212238" src="https://github.com/user-attachments/assets/ae89cd3a-f4b5-4a8c-b1ca-53c7e13c7e1a" />
<img width="1827" height="778" alt="Screenshot 2026-12-16 212309" src="https://github.com/user-attachments/assets/3218f787-0b8e-499a-8f92-b4dbe5006577" />

# Task Management System – Milestone 3

A RESTful Task Management API built using **Node.js, Express.js, MongoDB and Mongoose**. This project allows users to create, retrieve, update, delete, search, filter and sort tasks through REST API endpoints.

## Project Overview

The Task Management System is a backend application developed as part of the She Builds Milestone 3 project. It provides APIs to manage tasks efficiently and stores task information in MongoDB Atlas.

## Features

- Create new tasks.
- Retrieve all tasks.
- Retrieve a specific task using its ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by status and priority.
- Search tasks by title.
- Sort tasks by creation date.
- View task statistics.
- Input validation and centralized error handling.
- MongoDB database integration.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- dotenv
- CORS
- Postman
- Git and GitHub

## Project Structure

```text
Task-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```
## Live API Deployment

**Live API URL:** https://task-management-milestone-3.onrender.com

**Deployment Platform:** Render

**Database:** MongoDB Atlas

**Health Check:** https://task-management-milestone-3.onrender.com/
## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd Task-Management-System
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas connection string.

### 5. Start the server

```bash
node server.js
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Search, Filter and Sort

| Feature | Endpoint |
|---|---|
| Filter by status | `/api/tasks?status=Pending` |
| Filter by priority | `/api/tasks?priority=High` |
| Search by title | `/api/tasks?search=Node` |
| Newest first | `/api/tasks?sort=newest` |
| Oldest first | `/api/tasks?sort=oldest` |

## Task Data Fields

Each task contains:

- `title` – Required task title.
- `description` – Task description.
- `status` – Pending, In Progress or Completed.
- `priority` – Low, Medium or High.
- `dueDate` – Task due date.
- `createdAt` – Task creation timestamp.
- `updatedAt` – Last updated timestamp.

## Task Statistics

The statistics endpoint provides:

- Total number of tasks.
- Pending tasks.
- In Progress tasks.
- Completed tasks.

## API Testing

All API endpoints were tested using **Postman**.

The following operations were tested:

- POST – Create Task
- GET – Retrieve Tasks
- GET by ID – Retrieve Specific Task
- PATCH – Update Task
- DELETE – Delete Task
- Search and Filter
- Sorting
- Task Statistics
- Invalid input and error handling

MongoDB Atlas was used to verify database records and updates.

## Database

**MongoDB Atlas** is used to store task information.

Database name: `TaskManagementDB`

Collection name: `tasks`

Database credentials are stored in environment variables and should not be uploaded to GitHub.

## Error Handling

The application handles:

- Missing task titles.
- Invalid task status.
- Invalid priority values.
- Invalid task IDs.
- Tasks that do not exist.
- Database and server errors.

## AI Usage

AI tools were used for learning assistance, code guidance, debugging and improving project documentation during development. The application was implemented, tested and reviewed as part of the learning process.

## Project Status

**Completed – She Builds Milestone 3**
## Author

**Mahalakshmi S**

B.E. Computer Science and Engineering  
Prathyusha Engineering College

Developed using Node.js, Express.js and MongoDB.
