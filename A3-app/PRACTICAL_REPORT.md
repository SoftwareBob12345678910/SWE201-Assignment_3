# PRACTICAL REPORT - SWE201 Assignment 3

---

## 📋 COLLEGE LETTERHEAD & COVER PAGE

**[Your College Name Here]**  
Department of Information Technology  
Course: SWE201 - Full Stack Development  
Date: May 2026  
Student Name: [Your Name]  
Roll No: [Your Roll No]

---

## 1. TITLE OF THE PRACTICAL

**Full Stack Expense Tracker Application**  
*A Production-Ready Mobile and Web Application for Personal Finance Management*

---

## 2. AIM

To develop a complete full-stack expense tracking application that enables users to efficiently manage their personal finances through an intuitive mobile interface with secure backend authentication and database management.

---

## 3. OBJECTIVE

- Create a responsive mobile application using React Native and Expo
- Build a secure RESTful API backend using Node.js and Express
- Implement JWT-based authentication with password hashing
- Develop database models for Users, Expenses, and Categories
- Create reusable UI components with TypeScript
- Implement state management using Context API and useReducer
- Enable CRUD operations for expense management
- Integrate form validation and error handling
- Deploy and test the complete application workflow

---

## 4. LEARNING OUTCOME

After completion of this practical, the student will be able to:

- **LO1:** Design and implement full-stack web and mobile applications
- **LO2:** Apply secure authentication mechanisms (JWT) in applications
- **LO3:** Implement state management patterns in React applications
- **LO4:** Create RESTful APIs following industry standards
- **LO5:** Use TypeScript for type-safe application development
- **LO6:** Implement database operations using MongoDB/Supabase
- **LO7:** Handle errors and edge cases in production applications
- **LO8:** Manage project structure for scalability and maintainability

---

## 5. REQUIREMENTS

### Hardware Requirements
- System RAM: Minimum 4GB (8GB recommended)
- Storage: 5GB free disk space
- Processor: Intel i5 or equivalent

### Software Requirements
- **Node.js:** v16.0 or higher
- **npm:** v8.0 or higher
- **Expo CLI:** Latest version
- **VS Code / IDE:** For development
- **Git:** For version control
- **MongoDB / Supabase:** For database
- **Android Studio / Xcode:** For mobile testing

### Technologies Used
| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React Native, Expo | 19.1.0, 54.0.33 |
| Styling | React Native Styles | - |
| State Management | Context API + useReducer | - |
| Backend | Node.js, Express | 4.18.2 |
| Database | MongoDB/Supabase | Latest |
| Authentication | JWT, bcryptjs | 9.0.2, 2.4.3 |
| Language | TypeScript | 5.9.2 |
| API Client | Axios | 1.7.2 |
| Storage | AsyncStorage | 1.23.1 |

---

## 6. PROCEDURE

### Step 1: Environment Setup
```bash
# Install Node.js and npm from nodejs.org
# Verify installation
node --version && npm --version
```

### Step 2: Project Initialization
```bash
# Clone repository
git clone <repository-url>
cd A3-app

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 3: Configuration
- Create `.env` file in frontend root with API_URL
- Create `.env` file in backend with DATABASE_URL, JWT_SECRET
- Configure Supabase credentials in backend/config/supabaseClient.js

### Step 4: Database Setup
- Create MongoDB/Supabase database
- Run SQL schema from backend/SUPABASE_SCHEMA.sql
- Initialize database collections/tables

### Step 5: Start Services
```bash
# Terminal 1: Backend Server
cd backend && npm run dev

# Terminal 2: Frontend Application
npm start

# Choose Android, iOS, or Web platform
```

### Step 6: Testing
- Test user registration and login flow
- Test expense CRUD operations
- Test category management
- Test search and filter functionality
- Verify token persistence and auto-login

---

## 7. PROGRAM/CODE (GitHub Repository)

**Repository Link:** [Insert GitHub Repository URL]

### Key Implementation Files:

**Frontend:**
- [App.tsx](App.tsx) - Main application entry point
- [src/screens/LoginScreen.tsx](src/screens/LoginScreen.tsx) - Authentication UI
- [src/screens/AddExpenseScreen.tsx](src/screens/AddExpenseScreen.tsx) - Expense form
- [src/context/AuthContext.tsx](src/context/AuthContext.tsx) - Auth state management
- [src/context/ExpenseContext.tsx](src/context/ExpenseContext.tsx) - Expense state management
- [src/api/apiService.ts](src/api/apiService.ts) - API integration

**Backend:**
- [backend/server.js](backend/server.js) - Express server setup
- [backend/controllers/authController.js](backend/controllers/authController.js) - Auth logic
- [backend/controllers/expenseController.js](backend/controllers/expenseController.js) - Expense CRUD
- [backend/routes/authRoutes.js](backend/routes/authRoutes.js) - Auth endpoints
- [backend/models/User.js](backend/models/User.js) - User database model
- [backend/middleware/auth.js](backend/middleware/auth.js) - JWT verification

**Full Source Code Structure:**
```
A3-app/
├── src/
│   ├── screens/          [9 functional screens]
│   ├── components/       [8 reusable components]
│   ├── context/          [State management]
│   ├── hooks/            [Custom React hooks]
│   ├── api/              [Axios configuration]
│   ├── utils/            [Validators, storage]
│   └── constants/        [Colors, messages, payment methods]
├── backend/
│   ├── controllers/      [Business logic]
│   ├── routes/           [API endpoints]
│   ├── models/           [Database schemas]
│   ├── middleware/       [Auth, error handling]
│   └── config/           [Database configuration]
└── Configuration files   [package.json, tsconfig.json, etc.]
```

---

## 8. OUTPUT (Screenshot Placeholders)

### Screenshot 1: Splash Screen
```
[INSERT SCREENSHOT HERE]
Description: App loading screen with logo and branding
```

### Screenshot 2: Login Screen
```
[INSERT SCREENSHOT HERE]
Description: User authentication interface with email/password fields
```

### Screenshot 3: Home Dashboard
```
[INSERT SCREENSHOT HERE]
Description: Main dashboard showing total expenses and recent transactions
```

### Screenshot 4: Add Expense Screen
```
[INSERT SCREENSHOT HERE]
Description: Form to add new expense with category and payment method
```

### Screenshot 5: Expense List View
```
[INSERT SCREENSHOT HERE]
Description: Complete list of expenses with filtering options
```

### Screenshot 6: Expense Detail Screen
```
[INSERT SCREENSHOT HERE]
Description: Individual expense details with edit/delete options
```

### Screenshot 7: Category Management
```
[INSERT SCREENSHOT HERE]
Description: Category selection interface
```

### Screenshot 8: Profile Screen
```
[INSERT SCREENSHOT HERE]
Description: User profile with logout functionality
```

---

## 9. OBSERVATION

### Key Findings:

1. **Architecture:** Successfully implemented complete MVC architecture with clear separation of concerns
2. **Authentication:** JWT-based authentication with token persistence working correctly
3. **State Management:** Context API + useReducer provides efficient state management without Redux complexity
4. **UI/UX:** Clean, responsive design with Charcoal Gray and Mint Green color scheme
5. **Performance:** Optimistic UI updates and efficient rendering with React memo
6. **Error Handling:** Comprehensive error handling with user-friendly toast notifications
7. **Validation:** Form validation implemented for all user inputs
8. **Database:** Proper schema design with relationships between users, expenses, and categories
9. **API Integration:** Axios interceptors handle token refresh and error responses
10. **Type Safety:** Full TypeScript implementation ensures compile-time error detection

### Features Verified:
- ✅ User registration with email validation
- ✅ Secure login with JWT token generation
- ✅ Expense creation with date, category, and payment method
- ✅ Expense editing and deletion with confirmation dialog
- ✅ Category-wise expense grouping
- ✅ Search and filter functionality
- ✅ Pull-to-refresh for expense list
- ✅ Persistent authentication tokens
- ✅ Auto-login on app restart
- ✅ Dashboard with expense summary

---

## 10. PROBLEM ENCOUNTERED

### Issues Faced & Resolution:

| Problem | Cause | Solution |
|---------|-------|----------|
| CORS errors in backend | Missing CORS middleware | Added cors() middleware in Express |
| Token expiration | Missing refresh token logic | Implemented auto-refresh with interceptors |
| AsyncStorage delay | Async operation not awaited | Wrapped with proper async/await |
| Type errors in TypeScript | Missing type definitions | Created comprehensive type definitions |
| API connection failures | Incorrect environment variables | Documented .env configuration |
| Date picker not showing | Platform-specific issue | Implemented platform detection |
| State not persisting | Missing AsyncStorage integration | Added persistence layer in context |
| Navigation stack issues | Improper route setup | Configured RootNavigator correctly |

### Lessons Learned:
- Importance of environment configuration
- Proper error handling at each layer
- Value of TypeScript for preventing runtime errors
- Necessity of testing on actual devices/emulators
- Importance of following REST conventions

---

## 11. CONCLUSION

The Expense Tracker application has been successfully developed as a complete, production-ready solution for personal finance management. The project demonstrates:

✅ **Successful Implementation:** All required features have been implemented and tested  
✅ **Best Practices:** Code follows industry standards and architectural patterns  
✅ **Type Safety:** Full TypeScript implementation ensures maintainability  
✅ **Scalability:** Modular architecture allows easy feature additions  
✅ **User Experience:** Intuitive interface with responsive design  
✅ **Security:** JWT authentication with password hashing implemented  
✅ **Database:** Proper data modeling and relationships established  

### Future Enhancements:
- Advanced analytics and expense reports
- Budget tracking and notifications
- Multi-currency support
- Cloud backup functionality
- Export to CSV/PDF reports
- Recurring expense management
- Expense sharing with family members

**Status:** ✅ **COMPLETE AND PRODUCTION-READY**

---

**Report Submitted By:** [Your Name]  
**Date of Submission:** [Current Date]  
**Signature:** ___________________

