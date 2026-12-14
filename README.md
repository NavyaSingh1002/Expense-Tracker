# Expense Tracker

A full-stack personal finance management application built using the MERN stack. It helps users manage their income and expenses, monitor their financial activity, and visualize spending patterns through an interactive dashboard.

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

Create a `.env` file in the backend folder and add your MongoDB connection string and JWT secret.

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

### 4. Run the application

Start the backend and frontend using the development scripts configured in their respective `package.json` files.

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Future Improvements

- Budget setting and tracking
- Savings goals
- Improved financial insights

## Author

**Navya Singh**

GitHub: [NavyaSingh1002](https://github.com/NavyaSingh1002)
