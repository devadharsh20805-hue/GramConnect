# GramConnect

GramConnect is a modern, mobile-first responsive Progressive Web Application (PWA) designed to help panchayat residents quickly find local workers (e.g., electricians, plumbers, drivers) without any user registration, booking, or payment systems.

## Features

- **Mobile-First Design**: Optimized for smartphones with large touch-friendly buttons and easy navigation.
- **Bilingual Support**: Toggle between English and Malayalam seamlessly.
- **No Registration Required**: Instantly search for workers, view profiles, and call them directly via `tel:` links.
- **Progressive Web App (PWA)**: Can be installed on mobile devices for an app-like experience.
- **Admin Dashboard**: Manage workers, categories, and panchayat announcements.
- **Emergency Contacts**: Quick access to essential numbers like Ambulance, Police, and Fire Force.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS (v4), Lucide React (Icons), React Router DOM.
- **Backend**: Node.js, Express, MySQL2, JSON Web Token (JWT), bcryptjs.
- **Database**: MySQL.

## Project Structure

```
GramConnect/
├── frontend/               # React + Vite application
│   ├── public/             # PWA assets (icons, manifest)
│   ├── src/
│   │   ├── components/     # Reusable UI components (WorkerCard, BottomNav)
│   │   ├── context/        # Language Context for translation
│   │   ├── pages/          # Screens (Home, WorkerProfile, AdminDashboard, etc.)
│   │   ├── App.jsx         # Routing
│   │   └── index.css       # Tailwind configuration
│   └── vite.config.js      # Vite & PWA configuration
└── backend/                # Node.js + Express application
    ├── config/             # DB connection
    ├── routes/             # API endpoints
    ├── schema.sql          # Database schema & dummy data
    └── server.js           # Express entry point
```

## Getting Started

### 1. Database Setup

1. Make sure you have MySQL installed.
2. Create the database and insert dummy data using the provided schema script:
   ```bash
   mysql -u root -p < backend/schema.sql
   ```

### 2. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file (one is provided by default with placeholder credentials).
4. Start the server:
   ```bash
   npm start
   ```

### 3. Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Viewing the Application

Open your browser and navigate to `http://localhost:5173`. 
> **Tip:** For the best experience, open Chrome DevTools (F12) and toggle the Device Toolbar (Ctrl+Shift+M) to view the application in a mobile viewport.

## Dummy Admin Credentials
- **Username**: `admin`
- **Password**: `admin`

## License
MIT License
