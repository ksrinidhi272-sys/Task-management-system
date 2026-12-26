
# Task Management System

A Task Management System built using Node.js, Express.js, MongoDB, and React. This project helps users create, view, update, delete, search, and manage tasks efficiently.

## 🚀 Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- HTML
- CSS

## ✨ Features

- Create new tasks
- View all tasks
- Update task details
- Delete tasks
- Manage task status
- Set task priorities
- Search and filter tasks
- Track task progress
- REST API integration
- MongoDB database integration

## 📁 Project Structure

```text
Task-management-system/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── README.md
└── package.json
```

## 📋 Task Fields

| Field | Description |
|---|---|
| title | Task title |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task due date |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ksrinidhi272-sys/Task-management-system.git
```

### 2. Navigate to the project folder

```bash
cd Task-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the server folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own connection string.

### 5. Start the backend server

```bash
cd server
npm install
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🧪 Testing

API endpoints can be tested using Postman or the REST Client extension in VS Code.

## 🔐 Environment Variables

Keep your `.env` file private. Never upload database passwords or secret keys to GitHub.

## 👩‍💻 Author

**Srinidhi**

GitHub: https://github.com/ksrinidhi272-sys

## 📄 License

This project is created for learning and educational purposes.
