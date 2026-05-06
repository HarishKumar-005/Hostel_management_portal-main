# 🏠 Hostel Management Portal

A full-stack web application for managing hostel operations — rooms, students, and complaints.

**Architecture Flow:** `React (Frontend) → FastAPI (Backend) → Supabase (PostgreSQL Database)`

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React (Vite)                        |
| Backend  | FastAPI + SQLAlchemy (Python)       |
| Database | Supabase (PostgreSQL direct connection) |

---

## Project Structure

```
Hostel_management_portal/
├── backend/
│   ├── main.py              # FastAPI application entry point
│   ├── database.py          # SQLAlchemy engine + Supabase connection
│   ├── models.py            # ORM models + Pydantic schemas
│   ├── routers/
│   │   ├── rooms.py         # /rooms endpoints (GET, POST)
│   │   └── complaints.py    # /complaints endpoints (GET, POST)
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Database connection string (DO NOT COMMIT)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main app with tab navigation
│   │   ├── api.js           # API client for backend calls
│   │   └── components/
│   │       ├── Navbar.jsx        # Top navigation bar
│   │       ├── RoomList.jsx      # Room cards with occupancy bars
│   │       ├── RoomForm.jsx      # Add new room form
│   │       ├── ComplaintList.jsx  # Complaint list with status badges
│   │       └── ComplaintForm.jsx  # File new complaint form
│   └── package.json
│
├── supabase_schema.sql      # Database tables + sample data
├── .gitignore
└── README.md
```

---

## 🚀 How To Run (Step-by-Step)

### Prerequisites

Make sure these are installed on your system:

| Tool       | Version | Download Link                              |
| ---------- | ------- | ------------------------------------------ |
| Python     | 3.11+   | https://www.python.org/downloads/          |
| Node.js    | 18+     | https://nodejs.org/                        |
| Supabase   | —       | https://supabase.com (create free account) |

---

### Step 1: Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and **sign in**
2. Open your project (or create a new one)
3. Click **SQL Editor** from the left sidebar
4. Open the file `supabase_schema.sql` from this project
5. **Copy all the SQL** and paste it into the Supabase SQL Editor
6. Click **Run** to create tables and insert sample data
7. Verify: Go to **Table Editor** — you should see `rooms`, `students`, and `complaints` tables with data

---

### Step 2: Get Your Database Connection String

1. In Supabase, go to **Project Settings** → **Database**
2. Find the **Connection String** section (URI format)
3. It looks like this:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
4. Replace `[YOUR-PASSWORD]` with the **database password** you set when creating the project

---

### Step 3: Configure Backend Environment

1. Open the file `backend/.env`
2. Paste your full connection string:

   ```env
   DATABASE_URL=postgresql://postgres:YourActualPassword@db.fccvsuywekrgbledqkxy.supabase.co:5432/postgres
   ```

   > ⚠️ Replace `YourActualPassword` with your real Supabase database password

---

### Step 4: Install & Run Backend (FastAPI)

Open a terminal and run:

```bash
# Navigate to backend folder
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server
python -m uvicorn main:app --reload
```

✅ **Backend runs at:** http://localhost:8000

**Verify it works:** Open http://localhost:8000 in your browser. You should see:
```json
{
  "status": "healthy",
  "service": "Hostel Management Portal API",
  "version": "1.0.0",
  "database": "Supabase PostgreSQL (direct connection)"
}
```

**Test the APIs:**
- http://localhost:8000/rooms — Should return list of rooms
- http://localhost:8000/students — Should return list of students
- http://localhost:8000/complaints — Should return list of complaints
- http://localhost:8000/docs — Interactive Swagger API documentation

---

### Step 5: Install & Run Frontend (React)

Open a **second terminal** and run:

```bash
# Navigate to frontend folder
cd frontend

# Install Node.js dependencies
npm install

# Start the React dev server
npm run dev
```

✅ **Frontend runs at:** http://localhost:5173

Open http://localhost:5173 in your browser to use the portal!

---

## 📋 API Endpoints

| Endpoint      | Method | Description          | Request Body                                      |
| ------------- | ------ | -------------------- | ------------------------------------------------- |
| `/`           | GET    | Health check         | —                                                 |
| `/rooms`      | GET    | Fetch all rooms      | —                                                 |
| `/rooms`      | POST   | Add new room         | `{"room_no": "401", "capacity": 4, "occupied": 0}` |
| `/complaints` | GET    | Fetch all complaints | —                                                 |
| `/complaints` | POST   | Add new complaint    | `{"student_id": "uuid", "issue": "description"}`  |
| `/students`   | GET    | Fetch all students   | —                                                 |
| `/docs`       | GET    | Swagger API docs     | —                                                 |

---

## 🔐 Validation Rules

| Field    | Rule                         |
| -------- | ---------------------------- |
| room_no  | Cannot be empty or blank     |
| capacity | Must be greater than 0       |
| occupied | Must be 0 or more            |
| issue    | Cannot be empty or blank     |

---

## ❓ Troubleshooting

| Problem                           | Solution                                                        |
| --------------------------------- | --------------------------------------------------------------- |
| `Missing DATABASE_URL` error      | Set your connection string in `backend/.env`                    |
| `connection refused` on frontend  | Make sure backend is running on port 8000 first                 |
| CORS errors in browser            | Backend CORS is configured for `localhost:5173` — use that port |
| `relation "rooms" does not exist` | Run `supabase_schema.sql` in Supabase SQL Editor                |
| `password authentication failed`  | Check your database password in the `.env` connection string    |
