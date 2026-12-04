# Full-Stack Responsive Portfolio Website

A modern, dark-navy and electric-blue full-stack developer portfolio built with **React.js (Vite)** on the frontend and **Node.js, Express.js, and MongoDB Atlas (Mongoose)** on the backend.

## Overview

This project showcases a personal developer portfolio with smooth section navigation, responsive mobile/tablet/desktop layouts, and a production-ready contact form workflow:

```text
React Contact Form -> Express API -> Validation & Sanitization -> MongoDB Atlas -> Success Response -> UI Feedback
```

## Features

- **Responsive Dark-Navy UI:** Custom CSS3 theme with smooth scrolling, hover animations, and a mobile hamburger navigation menu.
- **Reusable React Components:** `Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Contact`, and `Footer`.
- **Client & Server Validation:** Validates required fields, lengths, and email format on both the React frontend and Express backend, plus input sanitization.
- **MongoDB Atlas Persistence:** Stores contact form submissions in the `portfolioDB.contacts` collection with Mongoose timestamps.
- **Protected Admin Endpoint:** `GET /api/contact` is protected by `ADMIN_API_KEY` authentication (`Authorization: Bearer <key>` or `x-admin-key`).
- **Environment-Driven Security:** Sensitive credentials live in `.env` files (excluded via `.gitignore`), with strict CORS origin filtering.

## Technology Stack

- **Frontend:** React 19, Vite, HTML5, CSS3, JavaScript (ES6+), Fetch API
- **Backend:** Node.js, Express.js 5, Mongoose, CORS, dotenv
- **Database:** MongoDB Atlas (`portfolioDB` / `contacts`)
- **Deployment Targets:** Vercel (Frontend) & Render (Backend)

## Project Folder Structure

```text
level 1/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB Atlas connection & lifecycle handlers
│   ├── controllers/
│   │   └── contactController.js # Validation, sanitization, POST & GET handlers
│   ├── middleware/
│   │   ├── authMiddleware.js    # Admin key protection for GET /api/contact
│   │   └── errorMiddleware.js   # 404 & centralized error handling
│   ├── models/
│   │   └── Contact.js           # Mongoose schema for contacts collection
│   ├── routes/
│   │   └── contactRoutes.js     # /api/contact routes
│   ├── .env.example             # Backend environment variable template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Express app entry point
├── public/
│   ├── images/                  # Profile & project preview assets
│   └── Alex_Mercer_Resume.txt   # Sample downloadable resume
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js     # Centralized portfolio content
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example                 # Frontend environment variable template
├── .gitignore
├── index.html
└── package.json
```

## Installation & Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Mohit95482403/level-1.git
cd level-1
```

### 2. Frontend Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs at `http://localhost:5000`.

## Environment Variables

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:5000
```

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/portfolioDB?retryWrites=true&w=majority
ADMIN_API_KEY=your_strong_admin_secret_key
```

## MongoDB Atlas Setup

1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user with read/write permissions.
3. Whitelist your IP address (or configure Render's network access) under **Network Access**.
4. Create database `portfolioDB` and collection `contacts`.
5. Copy the Node.js connection string into `backend/.env` as `MONGODB_URI`.

## API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Returns server & database connection status |
| `POST` | `/api/contact` | Public | Validates, sanitizes, and saves a contact message |
| `GET` | `/api/contact` | Admin (`x-admin-key`) | Retrieves all saved messages sorted newest-first |

## Screenshots

- *Add desktop, mobile, Postman, and MongoDB Atlas screenshots in a `docs/` folder or link them here after deployment.*

## Links

- **GitHub Repository:** https://github.com/Mohit95482403/level-1.git
- **Live Frontend URL (Vercel):** `https://your-portfolio.vercel.app` *(update after deploying)*
- **Live Backend API URL (Render):** `https://your-backend.onrender.com` *(update after deploying)*

## Future Improvements

- Add rate limiting (`express-rate-limit`) to `POST /api/contact`
- Add email notifications (e.g., Nodemailer / Resend) on new contact submissions
- Add an admin dashboard view to manage messages in the browser
