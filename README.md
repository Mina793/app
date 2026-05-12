# ToDoList Application

A simple **ToDo List web application** built with:

* **Frontend:** React
* **Backend:** Express.js (Node.js)
* **Database:** MongoDB

The application allows users to **create, view, update, and delete tasks**.

---

# Project Structure

```
ToDoList
│── backend        # Express.js API
│── frontend       # React application
│── .gitignore
│── README.md
```

---

# Installation

## 1. Clone the repository

```bash
git clone https://github.com/your-username/todolist.git
cd todolist
```

---

# Backend Setup (Express.js)

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file inside the **backend folder**:

```
backend/.env
```

Add the following configuration:

```
MONGO_URI=mongodb://127.0.0.1:27017/todolist
PORT=5000
```

---

# Database Setup (MongoDB)

Make sure **MongoDB is installed and running** on your machine.

The application will automatically connect to MongoDB using:

```
mongodb://127.0.0.1:27017/todolist
```

If the database **todolist** does not exist, MongoDB will **create it automatically when the first data is inserted**.

---

# Start the Backend Server

```bash
npm start
```

The backend will run on:

```
http://localhost:5000
```

---

# Frontend Setup (React)

Open another terminal and go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the React application:

```bash
npm start
```

The frontend will run on:

```
http://localhost:3000
```

---

# Features

* Add new tasks
* View tasks
* Update tasks
* Delete tasks

---

# Technologies Used

* React
* Node.js
* Express.js
* MongoDB
* REST API

---

# Author

Imen AOUISSI
