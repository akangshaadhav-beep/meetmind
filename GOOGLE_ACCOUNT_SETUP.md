# 🔐 Google Account Setup for Bot

## Why You Need This

Google Meet requires you to be logged in to join meetings. The bot needs a Google account to authenticate.

## Setup Steps

### 1. Create a Dedicated Google Account (Recommended)

**Don't use your personal account!** Create a new one:

1. Go to https://accounts.google.com/signup
2. Create account: `meetmind.bot@gmail.com` (or any name)
3. Complete setup
4. **Important**: Turn off 2-Factor Authentication for this account
   - Go to https://myaccount.google.com/security
   - Turn off "2-Step Verification"

### 2. Add Credentials to .env

Edit `backend/.env`:

```bash
GROQ_API_KEY=your_actual_groq_api_key_here

# Google Account for Bot
GOOGLE_EMAIL=meetmind.bot@gmail.com
GOOGLE_PASSWORD=your_password_here
```

### 3. Test Login

Restart backend:
```bash
cd backend
npm run dev
```

Try joining a meeting - bot will login automatically!

## Security Notes

### ⚠️ Important

- **Never commit .env file** to git
- Use a dedicated bot account (not personal)
- Turn off 2FA on bot account
- Use a strong password
- Don't share credentials

### Why Turn Off 2FA?

Puppeteer can't handle 2FA prompts automatically. For production:
- Use OAuth tokens instead
- Or use Google Meet API (requires approval)
- Or handle 2FA manually once and save session

## Alternative: Use Your Account Temporarily

If you want to test quickly:

1. Use your personal Google account
2. Turn off 2FA temporarily
3. Add to .env
4. Test the bot
5. **Remove credentials after testing**
6. Turn 2FA back on

## Troubleshooting

### "Login failed"
- Check email/password are correct
- Make sure 2FA is OFF
- Try logging in manually first in Chrome
- Google may block "less secure apps" - allow them

### "Unusual activity detected"
- Google blocked the login
- Go to https://accounts.google.com/DisplayUnlockCaptcha
- Click "Continue"
- Try again

### "This browser is not secure"
- Google doesn't trust Puppeteer
- Use a real Chrome profile (advanced)
- Or create app-specific password

## Production Solution

For production, use one of these:

### Option 1: OAuth (Best)
```javascript
// Use Google OAuth instead of password
// Requires Google Cloud project setup
```

### Option 2: Session Cookies
```javascript
// Login once manually, save cookies
// Reuse cookies for bot
```

### Option 3: Google Meet API
```javascript
// Official API (requires Google approval)
// Most secure but complex setup
```

## Quick Test

1. Create bot account: `testbot123@gmail.com`
2. Turn off 2FA
3. Add to .env
4. Restart backend
5. Join a meeting
6. Bot logs in automatically!

---

**Current Status**: Password-based login (works but not ideal for production)

**Recommended**: Create dedicated bot account with 2FA disabled

**Next**: Implement OAuth for better security
