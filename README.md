# Expense Tracker

A full-stack personal finance management application built using the MERN stack. It helps users manage income and expenses, monitor financial activity, and visualize spending patterns through an interactive dashboard.

## Features

- **User Authentication** – Register and log in securely.
- **Dashboard** – View total balance, income, and expenses.
- **Expense Management** – Add, view, edit, and delete expenses.
- **Income Management** – Track and manage income records.
- **Analytics** – Visualize monthly cash flow and category-wise spending.
- **Transaction History** – View and filter income and expense transactions.
- **User-specific Data** – Each user can access only their own financial records.

## Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
Expense-Tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/NavyaSingh1002/Expense-Tracker.git
cd Expense-Tracker
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the MongoDB connection string and JWT secret using the environment variable names expected by the backend code.

Start the backend:

```bash
npm run dev
```

Backend: `http://localhost:5000`

### 3. Set up the frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## Available Scripts

**Backend**
- `npm run dev` – Start the backend using Nodemon.

**Frontend**
- `npm run dev` – Start the Vite development server.
- `npm run build` – Build the frontend for production.
- `npm run lint` – Run Oxlint.
- `npm run preview` – Preview the production build.

## Future Improvements

- Budget setting and tracking
- Savings goals
- Improved financial insights

## Author

**Navya Singh**



