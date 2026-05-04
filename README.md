# 🚀 TASKFLOW — Team Task Manager

> A full-stack team collaboration and productivity platform built with **Django REST Framework**, **JWT Authentication**, and a polished **Vanilla JavaScript frontend**.

---

# 📌 Overview

TASKFLOW is a modern project and task management web application designed for teams to:

* Manage projects efficiently
* Track tasks visually using Kanban boards
* Monitor deadlines and progress
* Collaborate with team members
* Enforce role-based permissions
* Deploy seamlessly to cloud platforms like Railway

---

# 🛠 Tech Stack

| Category       | Technology             |
| -------------- | ---------------------- |
| Backend        | Django 4.2             |
| API Framework  | Django REST Framework  |
| Authentication | SimpleJWT (JWT Tokens) |
| Frontend       | HTML, CSS, JavaScript  |
| Database       | SQLite / PostgreSQL    |
| Deployment     | Railway                |

---

# ✨ Core Features

## 🔐 Authentication

* User Signup
* User Login
* JWT Access + Refresh Tokens
* Role-based user permissions
* Secure API authentication

---

## 📁 Project Management

* Create projects
* Edit project details
* Delete projects
* Project statuses:

  * Active
  * On Hold
  * Completed
  * Archived
* Deadline management
* Overdue detection
* Team member management
* Progress tracking

---

## ✅ Task Management

* Full CRUD operations
* Kanban Board:

  * To Do
  * In Progress
  * In Review
  * Done
* Task priorities:

  * Low
  * Medium
  * High
  * Critical
* Due dates
* Task assignments
* Comment threads
* Sortable list view

---

## 📊 Dashboard

* Live task metrics:

  * Total Tasks
  * In Progress
  * Completed
  * Overdue
  * High Priority
  * Assigned to Me
* Project progress bars
* Recent projects overview
* My tasks table

---

# 👥 Role-Based Access Control

| Role            | Permissions             |
| --------------- | ----------------------- |
| Admin           | Full system control     |
| Member          | Own projects only       |
| Project Admin   | Manage members + tasks  |
| Task Owner      | Full task updates       |
| Assigned Member | Update task status only |

---

# 🌐 REST API Endpoints

## Authentication APIs

| Method | Endpoint                   | Description          |
| ------ | -------------------------- | -------------------- |
| POST   | `/api/auth/register/`      | Register user        |
| POST   | `/api/auth/login/`         | Login user           |
| GET    | `/api/auth/profile/`       | Current user profile |
| GET    | `/api/auth/users/`         | All users            |
| POST   | `/api/auth/token/refresh/` | Refresh token        |

---

## Project APIs

| Method | Endpoint                                  | Description     |
| ------ | ----------------------------------------- | --------------- |
| GET    | `/api/projects/`                          | List projects   |
| POST   | `/api/projects/`                          | Create project  |
| GET    | `/api/projects/{id}/`                     | Project details |
| PATCH  | `/api/projects/{id}/`                     | Update project  |
| DELETE | `/api/projects/{id}/`                     | Delete project  |
| POST   | `/api/projects/{id}/add-member/`          | Add member      |
| DELETE | `/api/projects/{id}/remove-member/{uid}/` | Remove member   |
| GET    | `/api/projects/{id}/members/`             | Project members |

---

## Task APIs

| Method | Endpoint                    | Description     |
| ------ | --------------------------- | --------------- |
| GET    | `/api/tasks/`               | List tasks      |
| POST   | `/api/tasks/`               | Create task     |
| GET    | `/api/tasks/{id}/`          | Task detail     |
| PATCH  | `/api/tasks/{id}/`          | Update task     |
| DELETE | `/api/tasks/{id}/`          | Delete task     |
| POST   | `/api/tasks/{id}/comments/` | Add comment     |
| GET    | `/api/tasks/dashboard/`     | Dashboard stats |

---

## Task Query Filters

```bash id="6nq3rw"
?project=<id>
?status=todo|in_progress|review|done
?priority=low|medium|high|critical
?assigned_to=me
?overdue=true
```

---

# 💻 Local Development Setup

## Requirements

* Python 3.10+
* Git
* VS Code (recommended)

---

## Step 1: Clone Repository

```bash id="6p8vtx"
git clone <your-repo-url>
cd taskmanager
```

---

## Step 2: Create Virtual Environment

### Windows

```bash id="1t9mzo"
python -m venv venv
venv\Scripts\activate
```

### Linux / Mac

```bash id="ptw6hl"
python3 -m venv venv
source venv/bin/activate
```

---

## Step 3: Install Dependencies

```bash id="9h7vmp"
pip install -r backend/requirements.txt
```

---

## Step 4: Database Setup

### Automatic

```bash id="t2r9qx"
bash setup.sh
```

### Manual

```bash id="svd6tn"
cd backend
python manage.py migrate
python manage.py createsuperuser
```

---

## Step 5: Run Development Server

```bash id="a5k8zr"
python manage.py runserver
```

---

## Step 6: Open Application

```txt id="9q7vko"
http://127.0.0.1:8000/
```

---

# 🔑 Demo Credentials

| Field    | Value                                   |
| -------- | --------------------------------------- |
| Email    | [admin@demo.com](mailto:admin@demo.com) |
| Password | admin123                                |

---

# 🛡 Django Admin Panel

```txt id="b4t8pr"
http://127.0.0.1:8000/admin/
```

---

# 🚂 Railway Deployment Guide

## Deployment Steps

### 1. Push project to GitHub

```bash id="9x4qmu"
git push origin main
```

---

### 2. Create Railway Project

* Go to Railway dashboard
* Select **Deploy from GitHub**
* Choose repository

---

### 3. Add Environment Variables

```env id="bb7mpw"
SECRET_KEY=your_secret_key
DEBUG=False
```

---

### 4. Add PostgreSQL Plugin

Railway auto-generates:

```env id="6y9zpt"
DATABASE_URL
```

---

### 5. Configure PostgreSQL in Django

```python id="8v3nrx"
import dj_database_url
DATABASE_URL = os.environ.get('DATABASE_URL')

if DATABASE_URL:
    DATABASES = {
        'default': dj_database_url.config(default=DATABASE_URL)
    }
```

---

### 6. Create Superuser

```bash id="c2m8pv"
python manage.py createsuperuser
```

---

# 📂 Project Structure

```txt id="k8m4zt"
taskmanager/
├── backend/
│   ├── core/
│   ├── accounts/
│   ├── projects/
│   ├── tasks/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css
│   │   └── js/
│   │       └── api.js
│   │
│   └── templates/
│       ├── index.html
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       ├── projects.html
│       └── project_detail.html
│
├── Procfile
├── railway.toml
├── runtime.txt
└── setup.sh
```

---

# 🗄 Database Models

## 👤 User

| Field    | Description  |
| -------- | ------------ |
| email    | Unique login |
| username | Display name |
| role     | admin/member |
| avatar   | Emoji avatar |

---

## 📁 Project

| Field       | Description          |
| ----------- | -------------------- |
| name        | Project title        |
| description | Details              |
| status      | Active/Completed/etc |
| deadline    | Due date             |
| owner       | Project creator      |
| members     | Team users           |

---

## 📌 Task

| Field       | Description        |
| ----------- | ------------------ |
| title       | Task title         |
| description | Details            |
| status      | Workflow stage     |
| priority    | Importance         |
| project     | Linked project     |
| assigned_to | Responsible member |
| due_date    | Deadline           |

---

## 💬 Comment

| Field      | Description |
| ---------- | ----------- |
| task       | Linked task |
| author     | User        |
| content    | Comment     |
| created_at | Timestamp   |

---

# 🌟 Future Improvements

* Real-time notifications
* WebSocket collaboration
* File attachments
* Email reminders
* Docker deployment
* CI/CD pipelines
* Analytics dashboards

---

# 👨‍💻 Author

**Built with Django REST Framework + Vanilla JavaScript**



---

# 📜 License

This project is for educational and assessment purposes.
