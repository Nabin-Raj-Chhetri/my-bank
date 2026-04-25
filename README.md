# SkillTrack – Education Platform (Frontend)

## 📌 Overview
SkillTrack is a React-based frontend web application that simulates an online learning platform. Users can browse courses, view detailed information, submit reviews, and interact with dynamic UI elements. The project demonstrates core frontend development concepts including routing, state management, and responsive design.

---

## ⚙️ Tech Stack
- React (Functional Components + Hooks)
- React Router (Client-side routing)
- Tailwind CSS (Styling)
- Vite (Development environment)
- JSON (Mock data)

---

## 🚀 Features

### 🔹 Core Features
- Multi-page navigation using React Router
- Course listing with dynamic rendering
- Individual course details page
- Shared state using Context API (favorites system)

### 🔹 User Interaction
- Search and filtering of courses
- Review form with validation (rating + text input)
- Dynamic UI updates (error/success feedback)
- Click-based navigation between pages

### 🔹 State Management
- Local state using `useState`
- Shared/global state using Context API
- Data passed between components without prop drilling

### 🔹 UI/UX
- Fully responsive (mobile, tablet, desktop)
- Consistent color scheme and layout
- Accessible elements (aria-labels, keyboard support)
- Clean spacing and visual hierarchy

### 🔹 Data Handling
- Static JSON data used as mock backend
- Simulated asynchronous loading
- Loading and error states handled in UI

---

## 📂 Folder Structure

src/
├── components/
│ ├── layout/ # Navbar, Footer
│ ├── ui/ # Reusable UI components
│
├── pages/
│ ├── Dashboard.jsx
│ ├── Courses.jsx
│ ├── CourseDetail.jsx
│ ├── Progress.jsx
│ ├── Profile.jsx
│
├── context/
│ └── AppContext.jsx # Global state (favorites)
│
├── data/
│ └── courses.json # Mock course data
│
├── App.jsx
└── main.jsx




---

## ▶️ Installation & Setup

```bash
npm install
npm run dev

Then open:

http://localhost:5173