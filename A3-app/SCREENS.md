# 📱 Screen Reference Guide

## 🔐 Authentication Screens

### LoginScreen
**File:** `src/screens/LoginScreen.tsx`

**Purpose:** Allow users to login with email and password

**Features:**
- Email input field
- Password input field
- Form validation
- Loading state on button
- Error toast notifications
- Link to Sign Up screen
- Charcoal Gray + Mint Green theme

**Form Fields:**
- Email (required, must be valid format)
- Password (required, min 6 characters)

**Actions:**
- Login (calls useAuth hook)
- Navigate to Sign Up

---

### SignUpScreen
**File:** `src/screens/SignUpScreen.tsx`

**Purpose:** Allow new users to create an account

**Features:**
- Name input field
- Email input field
- Password input field
- Confirm Password input field
- Form validation
- Password match verification
- Loading state on button
- Error handling
- Link to Login screen

**Form Fields:**
- Name (required, any text)
- Email (required, valid format)
- Password (required, min 6 characters)
- Confirm Password (must match password)

**Actions:**
- Sign Up (calls useAuth hook)
- Navigate to Login

---

## 🏠 Main App Screens

### SplashScreen
**File:** `src/screens/SplashScreen.tsx`

**Purpose:** Show loading/splash screen while restoring auth token

**Features:**
- 💰 Emoji logo
- App title
- Subtitle
- Charcoal Gray background
- Displayed while checking if user is logged in

---

### HomeScreen (Dashboard)
**File:** `src/screens/HomeScreen.tsx`

**Purpose:** Show user overview of their expenses

**Features:**
- Charcoal Gray header with greeting
- Summary card showing monthly total
- Recent expenses list (top 5)
- Pull-to-refresh functionality
- Empty state with "Add Expense" button
- Navigate to Add Expense screen
- Navigate to Expense Detail screen

**Data Displayed:**
- User greeting with current date
- Total amount for this month
- Recent 5 expenses with title, category, amount, date
- Category color indicator (left border)

**Actions:**
- Pull to refresh
- Add Expense button
- Tap expense to view details
- Tab navigation to other screens

---

### ExpenseListScreen
**File:** `src/screens/ExpenseListScreen.tsx`

**Purpose:** Show all expenses with filtering and search

**Features:**
- Full list of all expenses
- Search by expense title (real-time)
- Filter by category (tappable pills)
- Total amount calculation
- Pull-to-refresh
- Empty state message
- Expense items with details
- Navigate to Add Expense
- Navigate to Expense Detail

**Search & Filter:**
- Search box (live search)
- Category filter pills (All, Food, Transport, etc.)
- Multiple simultaneous filters
- Real-time filtered results

**Data Displayed:**
- Charcoal Gray header with "All Expenses" title
- Total for filtered expenses
- List of expense items
- Each item shows: icon, title, category, date, amount

**Actions:**
- Search expenses
- Filter by category
- Pull to refresh
- Tap to view details
- Add new expense
- Swipe/long-press (can be extended)

---

### HomeScreen (Tab)
**File:** `src/screens/HomeScreen.tsx`

**Purpose:** Dashboard accessible from bottom tab

**Features:**
- Same as HomeScreen above
- Accessible from tab navigation

---

### AddExpenseScreen
**File:** `src/screens/AddExpenseScreen.tsx`

**Purpose:** Create a new expense with all details

**Features:**
- Form with all expense fields
- Category dropdown modal
- Payment method dropdown modal
- Date picker
- Form validation
- Loading state on button
- Error handling
- Success notification
- Auto-navigate back on success

**Form Fields:**
- Title (required, text input)
- Amount (required, decimal input)
- Category (required, dropdown with 7 options)
- Payment Method (required, dropdown with 5 options)
- Date (required, date picker)
- Note (optional, multiline text)

**Categories Available:**
1. Food 🍔
2. Transport 🚗
3. Entertainment 🎬
4. Utilities 💡
5. Health ⚕️
6. Shopping 🛍️
7. Other 📦

**Payment Methods:**
1. Cash 💵
2. Credit Card 💳
3. UPI 📱
4. Wallet 👛
5. Bank Transfer 🏦

**Actions:**
- Select category from modal
- Select payment method from modal
- Pick date from date picker
- Add expense (submits to API)
- Cancel and go back

---

### ExpenseDetailScreen
**File:** `src/screens/ExpenseDetailScreen.tsx`

**Purpose:** View complete expense details

**Features:**
- Charcoal Gray header with expense title and amount
- All expense information displayed in cards
- Edit button (navigate to Edit screen)
- Delete button (show confirmation)
- Delete confirmation modal
- Success notification on delete
- Auto-navigate back on delete

**Information Displayed:**
- Title (in header)
- Amount (in header, Mint Green)
- Category name
- Payment method
- Date
- Note (if available)
- Created date

**Actions:**
- Edit Expense (navigate with expense ID)
- Delete Expense (show confirmation modal)
- Go Back (to previous screen)

**Confirmation Dialog:**
- Asks "Delete Expense?"
- Shows delete confirmation message
- Confirm or Cancel buttons
- Red danger button on confirm

---

### EditExpenseScreen
**File:** `src/screens/EditExpenseScreen.tsx`

**Purpose:** Modify an existing expense

**Features:**
- Form pre-filled with current expense data
- Same form structure as AddExpenseScreen
- Category dropdown modal
- Payment method dropdown modal
- Date picker
- Form validation
- Loading state on button
- Error handling
- Success notification
- Auto-navigate back on success

**Form Fields:**
- Title (pre-filled from expense)
- Amount (pre-filled from expense)
- Category (pre-filled, dropdown)
- Payment Method (pre-filled, dropdown)
- Date (pre-filled, date picker)
- Note (pre-filled from expense)

**Actions:**
- Modify any field
- Select new category
- Select new payment method
- Pick new date
- Save Changes (API update)
- Cancel and go back

---

### ProfileScreen
**File:** `src/screens/ProfileScreen.tsx`

**Purpose:** Show user profile and app information

**Features:**
- User avatar with initials
- User name
- User email
- Account information card
- Member since date
- App information
- App version
- Built with info
- Logout button
- Logout confirmation
- Success notification on logout

**Information Displayed:**
- Avatar (initials on Mint Green background)
- User name
- User email
- Name
- Email
- Member Since date
- App Version: 1.0.0
- Built With: React Native + Expo

**Actions:**
- Logout (show confirmation)
- Cancel logout
- Confirm logout

---

## 🗺️ Navigation Structure

### Tab Navigation (After Login)
```
├── Home Tab
│   ├── HomeScreen
│   ├── → AddExpenseScreen
│   ├── → ExpenseDetailScreen
│   └── → EditExpenseScreen
│
├── Expenses Tab
│   ├── ExpenseListScreen
│   ├── → AddExpenseScreen
│   ├── → ExpenseDetailScreen
│   └── → EditExpenseScreen
│
└── Profile Tab
    └── ProfileScreen
```

### Stack Navigation (Before Login)
```
├── LoginScreen
└── → SignUpScreen
```

---

## 🎯 Screen Flow Diagram

```
SplashScreen (checking token)
    ↓
    ├── Token Exists & Valid
    │   └── Bottom Tab Navigation
    │       ├── Home
    │       ├── Expenses
    │       └── Profile
    │
    └── No Token / Invalid
        └── Auth Stack
            ├── LoginScreen
            └── SignUpScreen
```

---

## 📊 Data Flow Per Screen

### HomeScreen
```
User Taps Home Tab
    ↓
useExpenses.fetchExpenses()
    ↓
ExpenseContext dispatches SET_EXPENSES
    ↓
Calculate total from top 5
    ↓
Display recent expenses
```

### AddExpenseScreen
```
User Fills Form
    ↓
useForm validates
    ↓
User Taps "Add Expense"
    ↓
useExpenses.createExpense()
    ↓
API POST /api/expenses
    ↓
Backend creates in DB
    ↓
ExpenseContext dispatches ADD_EXPENSE
    ↓
UI updates
    ↓
Toast success
    ↓
Navigate back
```

### ExpenseDetailScreen
```
User Taps Expense
    ↓
Find expense in ExpenseContext
    ↓
Display all details
    ↓
User Taps Delete
    ↓
Show confirmation modal
    ↓
User Confirms
    ↓
useExpenses.deleteExpense()
    ↓
API DELETE /api/expenses/:id
    ↓
ExpenseContext dispatches DELETE_EXPENSE
    ↓
Toast success
    ↓
Navigate back
```

---

## 🎨 Screen Styling

All screens use:
- Charcoal Gray (`#2C3E50`) for headers and primary text
- Mint Green (`#1ABC9C`) for buttons, accents, and highlights
- White background for main content
- Light gray (`#F8F9FA`) for section backgrounds
- Error red (`#E74C3C`) for delete actions
- Success green (`#27AE60`) for confirmations

### Typography
- Headers: 24-28px, bold, Charcoal Gray
- Body: 16px, regular, Charcoal Gray
- Labels: 12-14px, medium, Text Secondary
- Amounts: 18-32px, bold, Mint Green

### Spacing
- Large padding: 20px
- Medium padding: 16px
- Small padding: 12px
- Gaps between items: 8-12px

---

## 🔄 State Management Per Screen

### HomeScreen
- Uses: `useExpenses()` - to get expenses
- Displays: Recent 5 expenses
- Actions: Refresh, Navigate to Add, Navigate to Detail

### ExpenseListScreen
- Uses: `useExpenses()` - to get filtered expenses
- Local State: searchQuery, selectedCategory
- Displays: All filtered expenses
- Actions: Search, Filter, Refresh, Navigate to Add, Navigate to Detail

### AddExpenseScreen
- Uses: `useForm()` - for form validation
- Uses: `useExpenses()` - to create expense
- Local State: date, category, paymentMethod, modal visibility
- Actions: Submit, Cancel

### EditExpenseScreen
- Uses: `useForm()` - for form validation
- Uses: `useExpenses()` - to update expense
- Local State: date, category, paymentMethod, modal visibility
- Pre-loads: Existing expense data
- Actions: Submit, Cancel

### ProfileScreen
- Uses: `useAuth()` - to get user info
- Uses: `useAuth()` - to logout
- Local State: logoutConfirmVisible
- Displays: User info, app info
- Actions: Logout, Cancel

---

## ✅ Testing Each Screen

### LoginScreen
1. Test with valid credentials
2. Test with invalid email format
3. Test with short password
4. Test empty fields
5. Test error handling
6. Navigate to Sign Up

### SignUpScreen
1. Test with valid data
2. Test mismatched passwords
3. Test invalid email
4. Test existing email
5. Test short password
6. Navigate to Login

### HomeScreen
1. View dashboard
2. See recent expenses
3. Tap expense to view details
4. Pull to refresh
5. Tap Add Expense button
6. See empty state if no expenses

### ExpenseListScreen
1. View all expenses
2. Search by title
3. Filter by category
4. Filter by payment method
5. Combine filters
6. Pull to refresh
7. Tap expense for details

### AddExpenseScreen
1. Fill all fields
2. Select category
3. Select payment method
4. Pick date
5. Add note
6. Submit and verify in list
7. Test validation

### EditExpenseScreen
1. View pre-filled data
2. Modify each field
3. Save changes
4. Verify in list
5. Test validation

### ExpenseDetailScreen
1. View all details
2. Edit expense
3. Delete with confirmation
4. Test data display

### ProfileScreen
1. View user info
2. View app info
3. Test logout confirmation
4. Logout and verify redirect

---

**Last Updated: January 2024**
**All Screens Production-Ready ✅**
