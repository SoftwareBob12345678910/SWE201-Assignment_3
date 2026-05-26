# 💰 Expense Tracker - Full Stack Application

A complete, production-ready expense tracking mobile application built with React Native + Expo (Frontend) and Node.js + Express (Backend).

## 📋 Features

✅ **Authentication**
- User registration and login with JWT
- Secure password hashing with bcryptjs
- Token persistence using AsyncStorage
- Auto-login on app start if token exists
- Protected routes and API endpoints

✅ **Expense Management**
- Create, read, update, and delete expenses
- Categorize expenses (Food, Transport, Entertainment, etc.)
- Add payment methods (Cash, Card, UPI, Wallet, Bank Transfer)
- Add date picker for expense dates
- Add optional notes to expenses

✅ **Features**
- Real-time expense list with pull-to-refresh
- Filter expenses by category and payment method
- Search expenses by title
- Total expense calculations
- Dashboard with recent expenses summary
- Category-wise expense grouping

✅ **State Management**
- Context API + useReducer for global state
- Custom hooks (useAuth, useExpenses, useForm)
- AsyncStorage for persistence
- Optimistic UI updates

✅ **UI/UX**
- Clean, modern design with Charcoal Gray, Mint Green, and White theme
- Loading states and empty states
- Error messages and toast notifications
- Confirmation dialogs for destructive actions
- Smooth animations and transitions
- Mobile-responsive components

✅ **Backend**
- RESTful API with Express.js
- MongoDB database with Mongoose
- JWT authentication middleware
- Error handling and validation
- CORS enabled for mobile apps

## 🏗️ Project Structure

```
A3-app/
├── src/                           # Frontend React Native code
│   ├── api/
│   │   └── apiService.ts         # Axios configuration and API calls
│   ├── components/               # Reusable React Native components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Loading.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── Toast.tsx
│   │   ├── ExpenseItem.tsx
│   │   └── index.ts
│   ├── screens/                  # Screen components
│   │   ├── SplashScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── ExpenseListScreen.tsx
│   │   ├── ExpenseDetailScreen.tsx
│   │   ├── AddExpenseScreen.tsx
│   │   ├── EditExpenseScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/
│   │   └── RootNavigator.tsx     # Navigation setup
│   ├── context/                  # Context providers
│   │   ├── AuthContext.tsx
│   │   └── ExpenseContext.tsx
│   ├── reducers/                 # Redux-like reducers
│   │   ├── authReducer.ts
│   │   └── expenseReducer.ts
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useExpenses.ts
│   │   └── useForm.ts
│   ├── utils/                    # Utility functions
│   │   ├── validators.ts
│   │   └── storage.ts
│   ├── constants/                # Constants
│   │   ├── colors.ts
│   │   ├── messages.ts
│   │   └── payment.ts
│   ├── config/
│   │   └── env.ts               # Environment configuration
│   └── types/
│       └── index.ts             # TypeScript type definitions
├── backend/                       # Backend Node.js code
│   ├── controllers/              # Route handlers
│   │   ├── authController.js
│   │   ├── expenseController.js
│   │   └── categoryController.js
│   ├── routes/                   # API routes
│   │   ├── authRoutes.js
│   │   ├── expenseRoutes.js
│   │   └── categoryRoutes.js
│   ├── middleware/               # Express middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/                   # MongoDB schemas
│   │   ├── User.js
│   │   ├── Expense.js
│   │   └── Category.js
│   ├── config/                   # Configuration files
│   │   ├── config.js
│   │   └── database.js
│   ├── utils/                    # Helper utilities
│   │   └── auth.js
│   ├── server.js                 # Main server file
│   ├── package.json
│   └── .env.example
├── App.tsx                        # Main app component
├── package.json                   # Frontend dependencies
├── tsconfig.json
├── .env.example                   # Frontend environment example
└── README.md                      # This file
```

## 🔑 Key Technologies

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo** - React Native development platform
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **Context API + useReducer** - State management
- **AsyncStorage** - Local storage
- **TypeScript** - Type safety

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication token
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+) and npm
- Expo CLI (`npm install -g expo-cli`)
- MongoDB (local or MongoDB Atlas)
- Git

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense_tracker
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

4. **Start the backend server**
```bash
npm start
# or for development with auto-reload
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to project root**
```bash
cd ..
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and update the API base URL:
```
REACT_APP_API_BASE_URL=http://your-ip:5000/api
REACT_APP_API_TIMEOUT=30000
```

**Important**: Replace `your-ip` with your machine's local IP address (e.g., 192.168.1.100) to access the backend from your phone.

To find your IP:
- **Windows**: Run `ipconfig` in Command Prompt
- **Mac/Linux**: Run `ifconfig` in Terminal

4. **Start Expo development server**
```bash
npm start
```

5. **Run on device or emulator**
- Scan QR code with Expo Go app (iOS/Android)
- Or press `a` for Android emulator
- Or press `i` for iOS simulator

## 📱 API Endpoints

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - User login
GET    /api/auth/profile        - Get user profile (Protected)
```

### Expenses
```
GET    /api/expenses            - Get all expenses (Protected)
GET    /api/expenses/:id        - Get single expense (Protected)
POST   /api/expenses            - Create expense (Protected)
PUT    /api/expenses/:id        - Update expense (Protected)
DELETE /api/expenses/:id        - Delete expense (Protected)
```

### Categories
```
GET    /api/categories          - Get all categories (Protected)
POST   /api/categories          - Create category (Protected)
```

## 🔐 Authentication Flow

1. User registers/logs in
2. Backend validates credentials and returns JWT token
3. Token is stored in AsyncStorage
4. Token is included in all API requests via Axios interceptor
5. Backend validates token with auth middleware
6. On app restart, token is checked and user is auto-logged in

## 🎨 Color Theme

- **Primary (Charcoal Gray)**: #2C3E50
- **Secondary (Mint Green)**: #1ABC9C
- **White**: #FFFFFF
- **Success**: #27AE60
- **Error**: #E74C3C
- **Warning**: #F39C12

## 📊 State Management

### Auth State
```typescript
{
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean
}
```

### Expense State
```typescript
{
  expenses: Expense[]
  filteredExpenses: Expense[]
  isLoading: boolean
  error: string | null
  selectedExpense: Expense | null
  totalExpenses: number
  categories: Category[]
}
```

## 🔧 Configuration

### Frontend Config (`src/config/env.ts`)
```typescript
API_BASE_URL = 'http://192.168.1.100:5000/api'
API_TIMEOUT = 30000
```

### Backend Config (`backend/config/config.js`)
```javascript
MONGO_URI = process.env.MONGODB_URI
JWT_SECRET = process.env.JWT_SECRET
PORT = process.env.PORT || 5000
NODE_ENV = process.env.NODE_ENV || 'development'
```

## 🧪 Testing the App

### Test Credentials
```
Email: test@example.com
Password: password123
```

### Test Expenses
Create sample expenses with:
- Different categories (Food, Transport, etc.)
- Different payment methods (Cash, Card, etc.)
- Different dates
- With and without notes

### Test Features
- ✅ Login/Signup
- ✅ Create expense
- ✅ Update expense
- ✅ Delete expense with confirmation
- ✅ Filter by category
- ✅ Search by title
- ✅ View expense details
- ✅ Pull to refresh
- ✅ Logout

## 📝 Form Validation

- **Email**: Valid email format
- **Password**: Minimum 6 characters
- **Amount**: Must be positive number
- **Title**: Required field
- **Category**: Required field
- **Payment Method**: Required field
- **Date**: Required field

## 🚨 Error Handling

- Network errors with retry option
- Server errors with descriptive messages
- Validation errors with inline feedback
- Token expiration with auto-logout
- 404 errors for missing resources
- Unauthorized access (401)

## 📊 Database Schema

### User
```javascript
{
  _id: ObjectId
  name: String (required)
  email: String (required, unique)
  password: String (hashed, required)
  createdAt: Date
  updatedAt: Date
}
```

### Expense
```javascript
{
  _id: ObjectId
  title: String (required)
  amount: Number (required, > 0)
  categoryId: String (required)
  categoryName: String (required)
  date: Date (required)
  note: String
  paymentMethod: String (enum)
  userId: ObjectId (required, ref: User)
  createdAt: Date
  updatedAt: Date
}
```

### Category
```javascript
{
  _id: ObjectId
  name: String (required)
  color: String (required)
  icon: String
  userId: ObjectId (optional, ref: User)
  createdAt: Date
  updatedAt: Date
}
```

## 🎯 Key Components

### Screens
- **SplashScreen**: Shows app logo and name
- **LoginScreen**: Email/password login
- **SignUpScreen**: User registration
- **HomeScreen**: Dashboard with recent expenses
- **ExpenseListScreen**: All expenses with filters and search
- **ExpenseDetailScreen**: Full expense details with edit/delete
- **AddExpenseScreen**: Form to create new expense
- **EditExpenseScreen**: Form to edit existing expense
- **ProfileScreen**: User profile and app info

### Hooks
- **useAuth**: Auth state and methods
- **useExpenses**: Expense state and methods
- **useForm**: Form validation and handling

### Components
- **Button**: Reusable button with variants
- **Input**: Text input with validation errors
- **Card**: Container component
- **Loading**: Loading spinner
- **EmptyState**: Empty state UI
- **ConfirmDialog**: Confirmation modal
- **Toast**: Success/error notification
- **ExpenseItem**: Expense list item

## 🔄 Data Flow

```
User Input
    ↓
useForm Hook (Validation)
    ↓
Form Submit
    ↓
API Call (Axios)
    ↓
Backend Processing
    ↓
Database Operations
    ↓
Response
    ↓
Context Update
    ↓
UI Re-render
```

## 📱 Responsive Design

- Mobile-first approach
- Flexbox layouts
- Flexible padding and margins
- Font size scaling
- Touch-friendly UI elements (48px+ tap targets)

## 🔒 Security

- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens for authentication
- ✅ Token stored securely in AsyncStorage
- ✅ CORS enabled for mobile
- ✅ Protected API routes with middleware
- ✅ Input validation on both frontend and backend

## 🐛 Known Limitations

1. Categories are read-only (default provided)
2. No image support for expenses
3. No expense export functionality
4. No push notifications
5. No offline support (requires internet connection)
6. Single user per account (no expense sharing)

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongo_uri JWT_SECRET=your_secret
git push heroku main
```

### Frontend Deployment (Expo)
```bash
eas build --platform all
eas submit --platform all
```

## 📚 Learning Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

MIT License

## 🎓 Assignment Requirements Met

✅ Authentication with JWT
✅ Create, Read, Update, Delete operations
✅ State Management (Context API + useReducer)
✅ Backend Integration
✅ Proper Error Handling
✅ AsyncStorage Persistence
✅ Clean Folder Structure
✅ User-Friendly UI
✅ Comprehensive README
✅ Production-Ready Code

---

**Built with ❤️ for SWE201 Assignment 3**
