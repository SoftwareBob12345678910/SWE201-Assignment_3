# 🚀 Quick Start Guide

## Prerequisites
- Node.js v14+ and npm
- Git
- Expo CLI: `npm install -g expo-cli`
- MongoDB (local or MongoDB Atlas account)

## Step 1: Clone/Navigate to Project

```bash
cd SWE201-Assignment_3/A3-app
```

## Step 2: Backend Setup (5 minutes)

### 2.1 Install Backend Dependencies
```bash
cd backend
npm install
```

### 2.2 Configure MongoDB
Create `.env` file in backend folder:
```
MONGODB_URI=mongodb://localhost:27017/expense_tracker
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/expense_tracker

JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
PORT=5000
```

### 2.3 Start Backend Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

✅ Backend running on: `http://localhost:5000`

## Step 3: Frontend Setup (5 minutes)

### 3.1 Install Frontend Dependencies
```bash
cd ..
npm install
```

This will install:
- React Native
- Expo
- React Navigation
- Axios
- AsyncStorage
- And other dependencies

### 3.2 Configure Frontend API URL

**Important:** Edit `src/config/env.ts` and replace the IP address with your machine's local IP:

```typescript
const API_BASE_URL = 'http://YOUR_LOCAL_IP:5000/api';
```

**Find your IP:**
- **Windows (PowerShell):** `ipconfig` → Look for "IPv4 Address" (usually 192.168.x.x)
- **Mac/Linux (Terminal):** `ifconfig` → Look for inet address

Example:
```typescript
const API_BASE_URL = 'http://192.168.1.100:5000/api';
```

### 3.3 Start Frontend Server
```bash
npm start
```

## Step 4: Run the App

### Option A: Expo Go (Recommended for beginners)
1. Download **Expo Go** app from App Store or Play Store
2. Scan the QR code shown in terminal
3. App opens in Expo Go

### Option B: Android Emulator
```bash
npm start
Press: a
```

### Option C: iOS Simulator (Mac only)
```bash
npm start
Press: i
```

## Step 5: Test the App

### Test Account
```
Email: test@example.com
Password: password123
```

### Or Create New Account
1. Click "Sign Up"
2. Enter Name, Email, Password
3. Click "Sign Up"

### Test Features
- ✅ View dashboard with recent expenses
- ✅ Add new expense
- ✅ View all expenses
- ✅ Filter by category
- ✅ Search expenses
- ✅ Edit expense
- ✅ Delete expense
- ✅ View profile
- ✅ Logout

## 📁 Project Structure Quick Reference

```
Frontend Code: src/
├── screens/         → All app screens
├── components/      → Reusable UI components
├── navigation/      → Navigation setup
├── hooks/           → Custom React hooks
├── context/         → State management
├── api/             → API service
├── utils/           → Helper functions
└── constants/       → App constants

Backend Code: backend/
├── controllers/     → Request handlers
├── routes/          → API endpoints
├── models/          → Database schemas
├── middleware/      → Express middleware
└── server.js        → Main server file
```

## 🔧 Troubleshooting

### App won't connect to backend
- ✅ Check if backend server is running (`npm start` in backend folder)
- ✅ Verify API_BASE_URL in `src/config/env.ts` has correct IP
- ✅ Check if both frontend and backend are on same WiFi network
- ✅ Firewall might be blocking port 5000

### MongoDB connection error
- ✅ Check if MongoDB is running locally (`mongod`)
- ✅ Verify MONGODB_URI in backend `.env` file
- ✅ If using MongoDB Atlas, check connection string format

### Package installation fails
- ✅ Delete `node_modules` folder and `package-lock.json`
- ✅ Run `npm install` again
- ✅ Check Node.js version: `node --version` (should be v14+)

### Expo Go connection issues
- ✅ Make sure phone and computer are on same WiFi
- ✅ Disable firewall temporarily to test
- ✅ Use `npm start -- --tunnel` for tunnel connection

## 📊 API Testing

### Using Postman (Optional)

**Register:**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Create Expense:**
```
POST http://localhost:5000/api/expenses
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "title": "Lunch",
  "amount": 15.50,
  "categoryId": "1",
  "categoryName": "Food",
  "date": "2024-01-15",
  "paymentMethod": "card",
  "note": "Lunch with colleagues"
}
```

## 📱 Mobile Development Tips

1. **Use Expo Go for testing** - No build required
2. **Check console logs** - Tap device shake and open "Debug remote JS"
3. **Test on real device** - More accurate than emulators
4. **Use different categories** - To test filtering
5. **Clear AsyncStorage** - If stuck in login loop

## ✅ Checklist Before Submission

- [ ] Backend running on port 5000
- [ ] Frontend connects to backend (check in browser dev tools)
- [ ] Can register and login
- [ ] Can add expense
- [ ] Can view all expenses
- [ ] Can edit expense
- [ ] Can delete expense with confirmation
- [ ] Filtering works
- [ ] Search works
- [ ] Logout works
- [ ] No console errors

## 🎯 Next Steps

1. Read the main README.md for detailed documentation
2. Explore the codebase structure
3. Make it your own with custom features!
4. Deploy to production (see README for deployment steps)

## 📞 Support

Check the main README.md for:
- Full API documentation
- Database schema details
- Deployment instructions
- Technology stack information

---

**Happy coding! 🎉**
