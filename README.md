============================================================
  TASKFLOW — Team Task Manager
  Full-Stack Web Application
============================================================

TECH STACK
----------
Backend  : Django 4.2 + Django REST Framework + SimpleJWT
Frontend : Vanilla HTML, CSS, JavaScript (no framework)
Database : SQLite (local) / PostgreSQL (Railway deployment)
Auth     : JWT (JSON Web Tokens)
Deploy   : Railway

------------------------------------------------------------
FEATURES
------------------------------------------------------------

AUTHENTICATION
- User Signup & Login with JWT tokens
- Role-based access: Admin / Member
- Token refresh handled automatically

PROJECTS
- Create, view, edit projects
- Project status: Active, On Hold, Completed, Archived
- Set deadlines with overdue detection
- Progress tracking (% based on completed tasks)
- Add/remove team members with roles

TASKS
- Full CRUD on tasks
- Kanban board view (To Do / In Progress / In Review / Done)
- List view with sortable columns
- Priority levels: Low / Medium / High / Critical
- Assign tasks to team members
- Due dates with overdue highlighting
- Comment threads on each task

DASHBOARD
- Live stats: total, in progress, done, overdue, mine, high priority
- Recent projects with progress bars
- My assigned tasks table

ROLE-BASED ACCESS CONTROL
- Admin: full access to all projects, tasks, users
- Member: access to own projects only
- Project Admin: can manage members and all tasks
- Task Owner: can update any field
- Assigned Member: can update task status only

REST API ENDPOINTS
------------------
POST   /api/auth/register/              — Register
POST   /api/auth/login/                 — Login (returns JWT)
GET    /api/auth/profile/               — Get current user
GET    /api/auth/users/                 — List all users (for assignment)
POST   /api/auth/token/refresh/         — Refresh JWT

GET    /api/projects/                   — List projects
POST   /api/projects/                   — Create project
GET    /api/projects/{id}/              — Get project detail
PATCH  /api/projects/{id}/             — Update project
DELETE /api/projects/{id}/             — Delete project
POST   /api/projects/{id}/add-member/  — Add member to project
DELETE /api/projects/{id}/remove-member/{uid}/ — Remove member
GET    /api/projects/{id}/members/     — List project members

GET    /api/tasks/                      — List tasks (filterable)
POST   /api/tasks/                      — Create task
GET    /api/tasks/{id}/                 — Get task detail
PATCH  /api/tasks/{id}/                — Update task
DELETE /api/tasks/{id}/                — Delete task
POST   /api/tasks/{id}/comments/       — Add comment
GET    /api/tasks/dashboard/           — Dashboard stats

Query Params for /api/tasks/:
  ?project=<id>     Filter by project
  ?status=todo|in_progress|review|done
  ?priority=low|medium|high|critical
  ?assigned_to=me   My tasks
  ?overdue=true     Overdue tasks

------------------------------------------------------------
LOCAL SETUP
------------------------------------------------------------

Requirements: Python 3.10+

1. Clone the repository:
   git clone <your-repo-url>
   cd taskmanager

2. Create virtual environment:
   python -m venv venv
   source venv/bin/activate       # Linux/Mac
   venv\Scripts\activate          # Windows

3. Install dependencies:
   pip install -r backend/requirements.txt

4. Run setup script (creates DB + admin user):
   bash setup.sh

   OR manually:
   cd backend
   python manage.py migrate
   python manage.py createsuperuser

5. Start the server:
   cd backend
   python manage.py runserver

6. Open in browser:
   http://localhost:8000

Demo Login:
   Email:    admin@demo.com
   Password: admin123

Django Admin: http://localhost:8000/admin/

------------------------------------------------------------
RAILWAY DEPLOYMENT
------------------------------------------------------------

1. Push to GitHub

2. Go to https://railway.app → New Project → Deploy from GitHub

3. Select your repository

4. Add environment variables in Railway dashboard:
   SECRET_KEY=<generate a strong random string>
   DEBUG=False

5. Add PostgreSQL plugin from Railway dashboard
   (DATABASE_URL will be auto-set)

6. In backend/core/settings.py, uncomment the PostgreSQL section:
   import dj_database_url
   DATABASE_URL = os.environ.get('DATABASE_URL')
   if DATABASE_URL:
       DATABASES = {'default': dj_database_url.config(default=DATABASE_URL)}

7. Railway auto-runs migrations and collectstatic via Procfile

8. Create admin user after deploy (Railway shell):
   python manage.py createsuperuser

------------------------------------------------------------
PROJECT STRUCTURE
------------------------------------------------------------

taskmanager/
├── backend/
│   ├── core/               Django project config
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── accounts/           User auth app
│   │   ├── models.py       Custom User model
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── projects/           Projects app
│   │   ├── models.py       Project + ProjectMember
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── tasks/              Tasks app
│   │   ├── models.py       Task + Comment
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── static/
│   │   ├── css/style.css   Main dark-theme stylesheet
│   │   └── js/api.js       Auth + fetch utilities
│   └── templates/
│       ├── index.html
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       ├── projects.html
│       └── project_detail.html
├── Procfile                Railway process config
├── railway.toml            Railway deployment config
├── runtime.txt             Python version
└── setup.sh                Local setup script

------------------------------------------------------------
DATABASE MODELS
------------------------------------------------------------

User (accounts.User extends AbstractUser)
  - email (unique, used as login)
  - username
  - role: admin | member
  - avatar: emoji character

Project (projects.Project)
  - name, description, status, deadline
  - owner → User (FK)
  - members → User (M2M via ProjectMember)
  - Computed: task_count, completed_task_count, progress %

ProjectMember (projects.ProjectMember)
  - project → Project (FK)
  - user → User (FK)
  - role: admin | member

Task (tasks.Task)
  - title, description
  - status: todo | in_progress | review | done
  - priority: low | medium | high | critical
  - project → Project (FK)
  - assigned_to → User (FK, nullable)
  - created_by → User (FK)
  - due_date, is_overdue (computed)

Comment (tasks.Comment)
  - task → Task (FK)
  - author → User (FK)
  - content, created_at

------------------------------------------------------------
AUTHOR
------------------------------------------------------------
Built with Django REST Framework + Vanilla JS
Submitted for Ethara.ai Full-Stack Assessment

============================================================