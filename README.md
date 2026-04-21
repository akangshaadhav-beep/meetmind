# 🤖 MeetMind - AI Meeting Intelligence Platform

> **Premium AI-powered meeting bot that automatically joins Google Meet, records conversations, and generates intelligent summaries**

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8.svg)](https://tailwindcss.com/)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3-orange.svg)](https://groq.com/)

![MeetMind Banner](https://via.placeholder.com/1200x400/0F1117/3B7EF6?text=MeetMind+-+AI+Meeting+Intelligence)

## ✨ Features

### 🎥 Live Meeting Bot
- **Auto-joins Google Meet** - Bot joins as a participant
- **Real-time transcription** - Captures live captions
- **WebSocket updates** - See transcript as it happens
- **Camera/Mic off** - Silent observer mode

### 🤖 AI-Powered Analysis
- **Smart summaries** - Executive summaries with Groq Llama 3.3
- **Action items extraction** - Automatically finds tasks
- **Priority tagging** - High/Medium/Low/Critical
- **Skill categorization** - Tags required skills
- **Participant detection** - Identifies speakers

### 🎨 Premium UI
- **Modern design** - shadcn/ui + Tailwind CSS
- **Glassmorphism** - Frosted glass effects
- **Smooth animations** - Fade-ins, slide-ups
- **Dark theme** - Professional appearance
- **Responsive** - Works on all devices

### 📊 Dashboard
- **Meeting history** - Browse past meetings
- **Stats overview** - Quick metrics
- **Live bot control** - Join/leave meetings
- **Real-time transcript** - Watch as it records

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Chrome/Chromium (auto-installed by Puppeteer)
- Groq API key (free at [console.groq.com](https://console.groq.com))
- Google account for bot

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/meetmind.git
cd meetmind
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file:
```bash
GROQ_API_KEY=your_groq_api_key
GOOGLE_EMAIL=bot_account@gmail.com
GOOGLE_PASSWORD=bot_password
```

### 3. Setup Frontend
```bash
cd frontend
npm install
```

### 4. Run Application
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

Open: **http://localhost:5173**

## 📖 Usage

### Join a Google Meet

1. **Create Meeting** at [meet.google.com](https://meet.google.com)
2. **Copy link**: `https://meet.google.com/abc-defg-hij`
3. **Open MeetMind** → Click "Live Bot"
4. **Paste link** and enter meeting ID
5. **Click "Join Meeting"**
6. **Enable captions** in Google Meet (⋮ → Captions)
7. **Watch transcript** appear in real-time!

### Manual Upload

1. Click "New Meeting"
2. Paste transcript text
3. Click "Process Meeting"
4. View AI-generated summary and action items

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Zustand** - State management
- **React Query** - Data fetching
- **date-fns** - Date formatting

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Puppeteer** - Browser automation
- **WebSocket** - Real-time communication
- **Groq API** - AI processing (Llama 3.3 70B)

### AI Models
- **Groq Llama 3.3 70B** - Meeting analysis
- **Groq Whisper** - Transcription (coming soon)

## 📁 Project Structure

```
meetmind-app/
├── backend/
│   ├── services/
│   │   ├── meetingBot.js       # Bot orchestration
│   │   ├── googleMeetBot.js    # Google Meet integration
│   │   └── websocket.js        # Real-time updates
│   ├── server.js               # Express server
│   ├── package.json
│   └── .env                    # API keys (not in git)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/             # shadcn/ui components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── AppLayout.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Meetings.tsx
│   │   │   ├── NewMeeting.tsx
│   │   │   ├── MeetingDetail.tsx
│   │   │   └── LiveMeeting.tsx
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── botApi.ts
│   │   │   ├── localStorage.ts
│   │   │   └── utils.ts
│   │   └── types/
│   └── package.json
├── .gitignore
└── README.md
```

## 🔐 Security

### Environment Variables
Never commit `.env` files! They contain:
- Groq API key
- Google account credentials

### Google Account
- Use dedicated bot account (not personal)
- Turn off 2FA for bot account
- Use strong password
- See `GOOGLE_ACCOUNT_SETUP.md` for details

### Data Privacy
- Transcripts stored locally (localStorage)
- No data sent to third parties
- Bot visible to all meeting participants
- Host can remove bot anytime

## 🐛 Troubleshooting

### Bot Can't Join Meeting
**Issue**: "Failed to join meeting"

**Solutions**:
- Check Google credentials in `.env`
- Ensure 2FA is OFF on bot account
- Meeting may require host approval
- Check backend terminal for errors

### No Transcript Appearing
**Issue**: Captions not showing

**Solutions**:
- Enable captions in Google Meet (⋮ → Turn on captions)
- Speak in the meeting
- Wait 2-3 seconds
- Check browser console for errors

### Puppeteer Issues
**Issue**: "Chrome not found"

**Solution**:
```bash
cd backend
npm install puppeteer
```

Puppeteer downloads Chrome automatically.

## 📚 Documentation

- **[GOOGLE_ACCOUNT_SETUP.md](./GOOGLE_ACCOUNT_SETUP.md)** - Bot account setup
- **[GOOGLE_MEET_BOT.md](./GOOGLE_MEET_BOT.md)** - Google Meet integration
- **[AI_BOT_FEATURE.md](./AI_BOT_FEATURE.md)** - Bot architecture
- **[PHASE_2_COMPLETE.md](./PHASE_2_COMPLETE.md)** - Development log
- **[QUICK_GUIDE.md](./QUICK_GUIDE.md)** - Quick reference

## 🗺️ Roadmap

### Current (v1.0)
- ✅ Google Meet bot integration
- ✅ Real-time transcription
- ✅ AI summary generation
- ✅ Action item extraction
- ✅ Premium UI with shadcn/ui
- ✅ WebSocket real-time updates

### Coming Soon (v1.1)
- [ ] Zoom support
- [ ] Microsoft Teams support
- [ ] Audio recording + Groq Whisper
- [ ] Calendar integration (Google/Outlook)
- [ ] Auto-join scheduled meetings

### Future (v2.0)
- [ ] Team collaboration
- [ ] User authentication
- [ ] Database integration (Supabase)
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 🙏 Acknowledgments

- **Groq** - Lightning-fast AI inference
- **shadcn/ui** - Beautiful component library
- **Puppeteer** - Browser automation
- **Radix UI** - Accessible primitives

## 📧 Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/meetmind/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/meetmind/discussions)

## ⭐ Star History

If you find this project useful, please star it!

---

**Built with ❤️ using React, TypeScript, Tailwind CSS, shadcn/ui, and Groq AI**

**Made by [Your Name]**
