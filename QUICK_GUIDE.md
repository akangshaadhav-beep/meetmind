# 🎯 Quick Guide - How to Use

## Meeting ID Field

**The Meeting ID is just a label for YOU to track the meeting.**

You can put ANYTHING:
- `meeting-1`
- `my-test`
- `standup-jan-15`
- `client-call`

It's NOT the Google Meet code! It's just for your internal tracking.

## How to Use

### Step 1: Get Google Meet Link
Go to https://meet.google.com and create a meeting.

Copy the FULL link, like:
```
https://meet.google.com/abc-defg-hij
```

### Step 2: Paste in App
1. Open http://localhost:5173
2. Click "Live Bot"
3. **Meeting URL**: Paste `https://meet.google.com/abc-defg-hij`
4. **Meeting ID**: Type anything like `test-1`
5. Click "Join Meeting"

### Step 3: Watch It Work
- Chrome opens
- Bot joins meeting
- You see it in participants
- Enable captions in Meet (⋮ → Captions)
- Transcript appears!

## If It Fails

### Check Backend Terminal
Look for error messages like:
- "Could not find join button" → Meeting page changed
- "Navigation timeout" → Slow internet
- "Failed to join" → Invalid link

### Common Fixes

**1. Meeting Requires Approval**
- Host must click "Admit" to let bot in
- OR create meeting with "Anyone can join"

**2. Invalid Link**
- Make sure link starts with `https://meet.google.com/`
- Link must be complete
- Don't use expired links

**3. Puppeteer Not Installed**
```bash
cd backend
npm install puppeteer puppeteer-extra puppeteer-extra-plugin-stealth
```

**4. Chrome Not Found**
Puppeteer will download Chrome automatically on first run.

## Test It

1. Create a Google Meet
2. Join from your phone
3. Let bot join from app
4. Speak on phone
5. Enable captions in Meet
6. Watch transcript appear in app!

## Still Not Working?

Check backend terminal for exact error message and share it!
