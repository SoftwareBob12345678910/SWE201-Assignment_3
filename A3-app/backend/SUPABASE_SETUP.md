# 🚀 Supabase Setup Guide

Switched from MongoDB to **Supabase PostgreSQL**! Here's how to set it up:

## Step 1: Create Supabase Account

1. Go to https://supabase.com
2. Click **"Start your project"**
3. Sign up with GitHub or Email
4. Create a new organization (if needed)

## Step 2: Create a New Project

1. Click **"New project"**
2. Enter project name: `expense-tracker`
<!-- password: TvPr9h24wA3P-_Y -->
3. Choose a strong database password (save it!)
4. Select a region closest to you
5. Click **"Create new project"**
6. Wait for it to be ready (2-3 minutes)

## Step 3: Get Your Credentials

Once your project is ready:

1. Go to **Settings → API** (left sidebar)
2. Copy the following and save them:
   - **Project URL** (looks like: `https://xxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

## Step 4: Create Database Tables

1. In your Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New Query"**
3. Copy the entire contents of `SUPABASE_SCHEMA.sql` file
4. Paste it into the SQL editor
5. Click **"Run"** (▶ button)
6. You should see the tables created successfully

## Step 5: Configure Backend .env

1. In your `backend/` folder, create a file named `.env`
2. Add these lines:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-from-step-3
JWT_SECRET=your_super_secret_key_12345
NODE_ENV=development
PORT=5000
```

Replace:
- `https://your-project.supabase.co` with your actual Project URL
- `your-anon-key-from-step-3` with your actual anon public key

## Step 6: Install Dependencies

```bash
cd backend
npm install
```

## Step 7: Start the Backend

```bash
npm start
```

You should see:
```
Server is running on port 5000
Supabase connected successfully
```

---

## ✅ Verify Supabase Connection

### Test with cURL (Windows PowerShell)

```powershell
# Test registration
$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
    -Method POST `
    -Headers $headers `
    -Body $body
```

You should get a response with a token!

---

## 🔧 Troubleshooting

### "Missing Supabase credentials"
- Check that `.env` file exists in `backend/` folder
- Verify SUPABASE_URL and SUPABASE_ANON_KEY are correct
- Make sure there are no extra spaces

### "Tables do not exist"
- Go to Supabase SQL Editor
- Run the commands from `SUPABASE_SCHEMA.sql` again
- Check the Supabase Tables view to see if tables were created

### "Connection timeout"
- Check your internet connection
- Verify Project URL is correct in `.env`
- Make sure Supabase project is active (not paused)

### "Auth errors"
- Make sure JWT_SECRET is set in `.env`
- Verify token format in API requests

---

## 📊 View Your Data

1. In Supabase dashboard, click **"Table Editor"** (left sidebar)
2. Select any table (users, expenses, categories)
3. You'll see all your data in a spreadsheet view
4. You can edit, add, or delete rows directly

---

## 🔐 Security Notes

- Keep your Supabase keys private!
- Never commit `.env` to GitHub
- Use `.gitignore` to exclude `.env` files
- For production, use Row Level Security (RLS) - it's already in SUPABASE_SCHEMA.sql

---

## 📝 Key Differences from MongoDB

| MongoDB | Supabase (PostgreSQL) |
|---------|---|
| `_id` field | `id` field |
| `userId` | `user_id` |
| `categoryId` | `category_id` |
| `categoryName` | `category_name` |
| `paymentMethod` | `payment_method` |
| `createdAt` | `created_at` |
| `updatedAt` | `updated_at` |
| Mongoose schemas | SQL tables |
| Object IDs | UUIDs |

The backend code already handles these mappings!

---

## 🎯 What's Changed

✅ **Frontend:** No changes needed! App still works the same
✅ **Backend:** Controllers updated to use Supabase client
✅ **Database:** Tables created with SQL schema
✅ **Authentication:** JWT still works, same as before
✅ **API:** All endpoints still work identically

---

## 🚀 Next Steps

1. Verify backend is running: `npm start` in `backend/` folder
2. Install frontend dependencies: `npm install` in root folder
3. Update `src/config/env.ts` with your machine's IP address
4. Start frontend: `npm start` in root folder
5. Scan QR code with Expo Go

That's it! Your app now uses Supabase! 🎉

---

## 📚 Useful Supabase Links

- **Dashboard**: https://app.supabase.com
- **Documentation**: https://supabase.com/docs
- **JavaScript Client**: https://supabase.com/docs/reference/javascript
- **SQL Reference**: https://supabase.com/docs/guides/database

---

**Happy coding! 🚀**
