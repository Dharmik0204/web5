# CampusOne — College Management System

A full-stack MERN college management platform with role-based dashboards for **Admin**, **Faculty**, and **Student**.

## Tech Stack

- **MongoDB** + **Mongoose**
- **Express.js** (MVC)
- **React** + **Vite**
- **Redux Toolkit**, React Router, Axios, React Hook Form, Zod, Framer Motion, Recharts

## Project Structure

```
web5/
├── client/          # React frontend
└── server/          # Express API
```

## Quick Start

### 1. Backend

```bash
cd server
cp .env.example .env
npm install
npm run seed    # creates demo users
npm run dev
```

### 2. Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`

## Demo Accounts (after seed)

| Role    | Email                   | Password    |
|---------|-------------------------|-------------|
| Admin   | admin@campusone.edu     | admin123    |
| Faculty | faculty@campusone.edu   | faculty123  |
| Student | student@campusone.edu   | student123  |

## Features

### Admin
- Analytics dashboard with charts
- Student & faculty management
- Courses, subjects, timetable, notices, results

### Faculty
- Mark attendance
- Upload marks & assignments
- Manage study materials
- View students & timetable

### Student
- Attendance & results overview
- Timetable & notices
- Assignment submission
- Study materials download

## API Overview

- `POST /api/auth/login` — Login
- `POST /api/auth/register` — Register (student/faculty)
- `GET /api/dashboard/admin|faculty|student` — Role dashboards
- `GET/POST/PUT/DELETE /api/courses` — Course CRUD
- `GET/POST/PUT/DELETE /api/subjects` — Subject CRUD
- Similar routes for attendance, results, assignments, study-materials, notices, timetables
- `POST /api/upload` — File upload (multer)

## Environment Variables

**server/.env**
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/college_management
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## Production Build

```bash
cd client && npm run build
cd server && npm start
```

Serve `client/dist` via your preferred static host or proxy through Express.
