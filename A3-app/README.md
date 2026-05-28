# Expense Tracker

A full-stack expense tracking mobile app built with React Native + Expo (Frontend) and Node.js + Express (Backend).

## Features

- **Authentication**: JWT-based login/signup with secure password hashing
- **Expense Management**: Create, read, update, delete expenses with categories and payment methods
- **Filtering & Search**: Filter by category/payment method, search by title
- **Dashboard**: View recent expenses and total calculations
- **State Management**: Context API + useReducer with AsyncStorage persistence
- **Modern UI**: Charcoal Gray, Mint Green theme with loading/empty states and toast notifications
- **Secure API**: RESTful endpoints with JWT middleware and CORS enabled

## Project Structure

```
A3-app/
├── src/                    # Frontend (React Native + TypeScript)
│   ├── components/         # Reusable UI components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation setup
│   ├── context/            # Auth & Expense contexts
│   ├── hooks/              # useAuth, useExpenses, useForm
│   ├── api/                # Axios API service
│   ├── utils/              # Validators, storage, helpers
│   └── constants/          # Colors, messages, payment methods
├── backend/                # Backend (Node.js + Express)
│   ├── controllers/        # Route handlers
│   ├── routes/             # API routes
│   ├── models/             # MongoDB schemas
│   ├── middleware/         # Auth & error handling
│   ├── config/             # Database & JWT config
│   └── server.js           # Main server file
├── App.tsx                 # Root component
└── package.json
```

## Technologies

- **Frontend**: React Native, Expo, TypeScript, React Navigation, Axios, Context API
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

## Quick Setup

### Prerequisites
- Node.js (v14+), npm, Expo CLI, MongoDB

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Add MONGODB_URI, JWT_SECRET, PORT
npm start  # Runs on http://localhost:5000
```

### Frontend
```bash
npm install
cp .env.example .env  # Set REACT_APP_API_BASE_URL=http://<your-ip>:5000/api
npm start
# Scan QR with Expo Go or press 'a' for Android / 'i' for iOS
```

**Get your IP**: Windows: `ipconfig`, Mac/Linux: `ifconfig`

## API Endpoints

```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - User login
GET    /api/auth/profile        - Get user profile (Protected)

GET    /api/expenses            - Get all expenses (Protected)
POST   /api/expenses            - Create expense (Protected)
PUT    /api/expenses/:id        - Update expense (Protected)
DELETE /api/expenses/:id        - Delete expense (Protected)

GET    /api/categories          - Get all categories (Protected)
```

## Security

- JWT token authentication with bcrypt password hashing
- Token stored securely in AsyncStorage
- Protected API routes with auth middleware
- Input validation on frontend and backend
- CORS enabled for mobile access

## Theme

- **Primary (Charcoal Gray)**: #2C3E50
- **Secondary (Mint Green)**: #1ABC9C
- **Success**: #27AE60
- **Error**: #E74C3C

## Form Validation

- Email: Valid format required
- Password: Minimum 6 characters
- Amount: Positive number required
- Title: Required field
- Category & Payment Method: Required fields
- Date: Required field

## Auth Flow

1. User registers/logs in
2. Backend returns JWT token
3. Token stored in AsyncStorage
4. Auto-login on app restart
5. Token included in all API requests
6. Protected routes validated with middleware
- [React Navigation](https://reactnavigation.org/)
- [Express.js Documentation](https://expressjs.com/)

## Assignment Requirements Met

Authentication with JWT
Create, Read, Update, Delete operations
State Management (Context API + useReducer)
Backend Integration
Proper Error Handling
AsyncStorage Persistence
Clean Folder Structure
User-Friendly UI
Comprehensive README
Production-Ready Code

---
