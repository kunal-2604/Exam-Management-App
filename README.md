# Exam Management App

This repository contains an exam management application with a Django backend and a React frontend.

## Overview

- Backend: Django project located in `server/`
- Frontend: React app located in `frontend/`
- Database: MongoDB Atlas

## Stage 1: Setup MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas and create a free account.
2. Create a new project.
3. Click **Build a Database** and choose the **Free** tier (M0).
4. Select a region and deploy the cluster.
5. Create a database user under **Database Access** and save the username/password.
6. Configure network access under **Network Access** and allow access from anywhere (development only).
7. Go to **Databases**, click **Connect** on your cluster, choose **Drivers → Node.js**, and copy the connection string.
8. Replace `<username>` and `<password>` with your credentials.

### Add to `.env`

Create or update `server/.env` with:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/exam-management?retryWrites=true&w=majority
```

## Stage 2: Start Backend

### Prerequisites

- Python 3.8+
- Virtual environment in `server/`
- `.env` file with `MONGODB_URI`

### Start backend

```bash
cd server
python -m venv .venv
```

Activate the virtual environment:

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate
```

**Windows Command Prompt:**

```cmd
.venv\Scripts\activate
```

**macOS/Linux:**

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create the default admin and office incharge users:

```bash
python manage.py shell
```

Then run the following inside the Django shell:

```python
from accounts.models import User

admin_user = User(username='admin', email='admin@example.com', role='ADMIN')
admin_user.set_password('admin123')
admin_user.save()
print(f"✅ Admin user created: {admin_user.username}")

office_user = User(username='office', email='office@example.com', role='OFFICE_INCHARGE')
office_user.set_password('office123')
office_user.save()
print(f"✅ Office Incharge user created: {office_user.username}")

exit()
```

Start the Django server:

```bash
python manage.py runserver
```

Backend will be available at `http://localhost:8000`.

## Stage 3: Start Frontend

### Prerequisites

- Node.js and npm installed
- Backend server running

### Start frontend

```bash
cd frontend
npm install
npm start
```

Frontend will be available at `http://localhost:3000`.

## Quick Start Checklist

- [ ] MongoDB Atlas cluster deployed
- [ ] Database user created
- [ ] Network access configured
- [ ] `server/.env` created with `MONGODB_URI`
- [ ] Backend started
- [ ] Frontend started

## Troubleshooting

| Issue | Solution |
| --- | --- |
| MongoDB connection failed | Check `.env` file has correct URI with username/password |
| Backend won't start | Ensure virtual environment is activated and dependencies installed |
| Frontend won't start | Run `npm install` and check Node.js version is 14+ |
| Can't connect frontend to backend | Check backend is running on port 8000 |

## Default Login Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Office Incharge Login:**
- Username: `office`
- Password: `office123`
