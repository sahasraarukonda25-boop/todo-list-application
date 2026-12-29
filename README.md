# To-Do List Application

A full-stack To-Do List application developed using React.js, Node.js, Express.js and MongoDB.

## Features

- Add new tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by All, Pending and Completed.
- Store tasks in MongoDB.
- Responsive and user-friendly interface.

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
todo-list-application/
├── client/
├── server/
│   ├── models/
│   ├── server.js
│   └── .env
└── .gitignore
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/sahasraarukonda25-boop/todo-list-application.git
```

### 2. Start the backend

```bash
cd todo-list-application/server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

### 3. Start the frontend

Open another terminal:

```bash
cd todo-list-application/client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Author

Sahasra Arukonda

GitHub: https://github.com/sahasraarukonda25-boop
