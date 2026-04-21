# 🎥 Google Meet Bot - Real Integration

## ✅ Now You Can Paste Real Google Meet Links!

The bot will **actually join** your Google Meet and record it!

## 🚀 How to Use

### 1. Start the Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 2. Get a Google Meet Link

Create a meeting at: https://meet.google.com

Example link: `https://meet.google.com/abc-defg-hij`

### 3. Use the Live Bot

1. Go to http://localhost:5173
2. Click **"Live Bot"**
3. Paste your Google Meet link
4. Enter a meeting ID (e.g., `my-meeting-1`)
5. Click **"Join Meeting"**

### 4. Watch the Magic! ✨

- A Chrome browser will open automatically
- Bot joins as "MeetMind AI Bot"
- Camera and mic are turned off
- Bot captures live captions
- Transcript appears in real-time!

## 🎯 What Happens

1. **Browser Opens**: Puppeteer launches Chrome
2. **Navigates to Meet**: Goes to your meeting URL
3. **Enters Name**: Types "MeetMind AI Bot"
4. **Turns Off Camera/Mic**: Automatically mutes
5. **Joins Meeting**: Clicks "Join now"
6. **Enables Captions**: Turns on live captions
7. **Captures Text**: Reads captions every 2 seconds
8. **Sends to Frontend**: Real-time via WebSocket

## ⚙️ Settings

### Bot Name
Change the bot name in the join request:
```javascript
{
  botName: "Your Custom Bot Name"
}
```

### Headless Mode
For production, edit `googleMeetBot.js`:
```javascript
headless: true  // Bot runs invisibly
```

### Caption Capture Interval
Adjust in `googleMeetBot.js`:
```javascript
this.captionInterval = setInterval(async () => {
  // Capture captions
}, 2000); // Change to 1000 for faster capture
```

## 🔒 Privacy & Permissions

### What the Bot Sees
- ✅ Live captions (if enabled in Meet)
- ✅ Participant names
- ✅ Meeting duration
- ❌ Video (camera is off)
- ❌ Audio (mic is muted)

### Meeting Host Control
- Host can remove the bot anytime
- Bot appears as "MeetMind AI Bot" in participants
- Bot announces itself (not hidden)

## 🐛 Troubleshooting

### Bot Can't Join
**Issue**: "Ask to join" requires host approval

**Solution**: 
- Have meeting host approve the bot
- Or use a meeting link that allows anyone to join

### No Captions Appearing
**Issue**: Captions not enabled in Meet

**Solution**:
1. In Google Meet, click the 3 dots (⋮)
2. Click "Turn on captions"
3. Bot will start capturing

### Browser Doesn't Open
**Issue**: Puppeteer not installed correctly

**Solution**:
```bash
cd backend
npm install puppeteer puppeteer-extra puppeteer-extra-plugin-stealth
```

### "Navigation timeout" Error
**Issue**: Slow internet or Meet not loading

**Solution**: Increase timeout in `googleMeetBot.js`:
```javascript
await this.page.goto(meetingUrl, { 
  waitUntil: 'networkidle2',
  timeout: 60000 // 60 seconds
});
```

## 🎨 UI Indicators

### Status Badges
- **Idle** (Gray): Not in meeting
- **Joining** (Blue): Connecting to Meet
- **Recording** (Green + Pulse): Active in meeting
- **Ended** (Gray): Meeting finished

### Real Bot vs Simulated
- **Real Bot**: Shows "Using Google Meet Bot"
- **Simulated**: Shows "Demo Mode"

## 📊 Limitations

### Current
- Only works with Google Meet
- Requires captions to be enabled
- Captures text only (no audio recording)
- One meeting at a time

### Coming Soon
- Zoom support
- Microsoft Teams support
- Audio recording + Groq Whisper
- Multiple simultaneous meetings
- Auto-enable captions

## 🔐 Security Notes

### API Keys
- Never commit `.env` file
- Keep Groq API key secret
- Don't share meeting links publicly

### Meeting Privacy
- Bot is visible to all participants
- Host can remove bot anytime
- Transcripts stored locally only
- No data sent to third parties

## 🎯 Best Practices

### Before Meeting
1. Test bot with a personal meeting first
2. Inform participants bot will join
3. Enable captions in Meet settings

### During Meeting
1. Monitor transcript in dashboard
2. Check bot status regularly
3. Leave bot gracefully when done

### After Meeting
1. Review captured transcript
2. Generate AI summary
3. Extract action items
4. Share with team

## 🚀 Production Deployment

### Environment Variables
```bash
# .env
GROQ_API_KEY=your_key
PUPPETEER_HEADLESS=true
PUPPETEER_ARGS=--no-sandbox,--disable-setuid-sandbox
```

### Server Requirements
- Node.js 18+
- Chrome/Chromium installed
- 2GB RAM minimum
- Stable internet connection

### Scaling
- Use queue system for multiple meetings
- Deploy on cloud (AWS/GCP/Azure)
- Use headless Chrome
- Monitor resource usage

## 📈 Next Steps

1. **Try it now** with a real Google Meet link!
2. **Enable captions** in your meeting
3. **Watch live transcription** appear
4. **Generate AI summary** after meeting

---

**Status**: ✅ **FULLY FUNCTIONAL**

**Supported**: Google Meet (live captions)

**Coming Soon**: Zoom, Teams, Audio Recording

**Questions?** Check the main README or create an issue!
