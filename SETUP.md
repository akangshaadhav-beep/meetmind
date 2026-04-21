# 🚀 QUICK SETUP GUIDE

## Step 1: Get Groq API Key (2 minutes)

1. Go to: https://console.groq.com
2. Sign up (free)
3. Click "API Keys" in sidebar
4. Click "Create API Key"
5. Copy the key

## Step 2: Configure Backend

1. Go to `backend` folder
2. Create a file named `.env`
3. Add this line:
   ```
   GROQ_API_KEY=paste_your_key_here
   ```
4. Save the file

## Step 3: Start the App

**Option A - Automatic (Windows):**
- Double-click `start.bat`

**Option B - Manual:**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

## Step 4: Use the App

1. Open browser: http://localhost:5173
2. Click "Sign In (Demo)"
3. Click "New Meeting"
4. Paste this sample transcript:

```
John: Let's start the sprint planning. Sarah, can you update us on the API integration?

Sarah: It's 80% done. I need frontend help to test. Mike, can you handle that by Friday?

Mike: Absolutely, I'll start tomorrow.

John: Great. Lisa, can you finalize the landing page design?

Lisa: Yes, mockups ready by Wednesday.

John: Perfect. Tom, please review the security audit. It's critical.

Tom: Will do and present next meeting.
```

5. Click "Process Meeting"
6. Wait 5-10 seconds
7. View AI-generated summary and action items!

## ✅ You're Done!

The app will:
- Extract all action items
- Identify priorities
- Generate summary
- List key decisions
- Tag required skills

## 🐛 Issues?

**Backend won't start:**
- Check `.env` file exists in `backend/` folder
- Verify Groq API key is correct

**Frontend can't connect:**
- Make sure backend is running (port 3001)
- Check no other app is using port 3001

**Need help?**
- Check README.md for detailed docs
- Verify both servers are running
