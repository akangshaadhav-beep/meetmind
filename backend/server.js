import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import meetingBot from './services/meetingBot.js';
import { initializeWebSocket, broadcastToMeeting, broadcastToAll } from './services/websocket.js';

dotenv.config();

const app = express();
const PORT = 3001;
const server = createServer(app);

// Initialize WebSocket
const wss = initializeWebSocket(server);

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'MeetMind Backend API is running',
    bot: {
      active: meetingBot.getActiveMeetings().length > 0,
      meetings: meetingBot.getActiveMeetings().length
    },
    endpoints: {
      processMeeting: 'POST /api/process-meeting',
      meetingQA: 'POST /api/meeting-qa',
      botJoin: 'POST /api/bot/join',
      botLeave: 'POST /api/bot/leave',
      botStatus: 'GET /api/bot/status/:meetingId'
    }
  });
});

// Process meeting transcript
app.post('/api/process-meeting', async (req, res) => {
  try {
    const { transcript } = req.body;

    const systemPrompt = `You are a professional meeting analyst AI. You extract structured, actionable intelligence from meeting transcripts with precision. Always respond with valid JSON only. No explanation, no preamble, no markdown code fences.`;

    const userPrompt = `Analyze the following meeting transcript and return a JSON object with this exact structure:

{
  "summary": "3-5 sentence executive summary of the meeting",
  "key_decisions": ["decision 1", "decision 2"],
  "topics_covered": ["topic1", "topic2"],
  "participants": ["Name1", "Name2"],
  "sentiment": "Productive | Neutral | Tense",
  "action_items": [
    {
      "title": "short task title",
      "description": "detailed description of what needs to be done",
      "assigned_to_name": "name from transcript or null",
      "required_skills": ["skill1", "skill2"],
      "priority": "low | medium | high | critical",
      "due_date_mentioned": "natural language due date or null",
      "context_quote": "exact quote from transcript where this task was mentioned"
    }
  ]
}

Rules:
- Extract EVERY task, follow-up, commitment, or action mentioned.
- If a person's name is mentioned alongside a task, set assigned_to_name.
- required_skills must be practical skill tags (e.g. "frontend", "legal review", "data analysis", "client communication", "design").
- priority is 'high' if a deadline is mentioned or urgency is expressed.
- context_quote must be the verbatim sentence(s) from the transcript.
- Return only the JSON. Nothing else.

Transcript:
${transcript}`;

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      }),
    });

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    res.json(result);
  } catch (error) {
    console.error('Error processing meeting:', error);
    res.status(500).json({ error: 'Failed to process meeting' });
  }
});

// Answer meeting question
app.post('/api/meeting-qa', async (req, res) => {
  try {
    const { meetingTitle, meetingDate, transcript, question } = req.body;

    const systemPrompt = `You are a meeting knowledge assistant. You answer questions based strictly on the meeting transcript provided. Never invent information. If the answer is not in the transcript, say so clearly. Always cite the exact part of the transcript that contains your answer. Respond with JSON only.`;

    const userPrompt = `Meeting Title: ${meetingTitle}
Meeting Date: ${meetingDate}

Transcript:
${transcript}

Question: ${question}

Return this JSON:
{
  "answer": "clear, direct answer to the question",
  "source_quote": "exact sentence or passage from transcript that supports the answer",
  "confidence": "high | medium | low",
  "not_found": true/false
}

If not_found is true, set answer to: "This information was not mentioned in the meeting transcript." and source_quote to null.`;

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    res.json(result);
  } catch (error) {
    console.error('Error answering question:', error);
    res.status(500).json({ error: 'Failed to answer question' });
  }
});

// Bot endpoints
app.post('/api/bot/join', async (req, res) => {
  try {
    const { meetingUrl, meetingId, options } = req.body;

    if (!meetingUrl || !meetingId) {
      return res.status(400).json({ error: 'Meeting URL and ID required' });
    }

    const meeting = await meetingBot.joinMeeting(meetingUrl, meetingId, options);
    
    broadcastToAll({
      type: 'bot-joined',
      meetingId,
      meeting
    });

    res.json({ 
      success: true, 
      meeting,
      message: 'Bot is joining the meeting...' 
    });
  } catch (error) {
    console.error('Error joining meeting:', error);
    res.status(500).json({ error: 'Failed to join meeting' });
  }
});

app.post('/api/bot/leave', async (req, res) => {
  try {
    const { meetingId } = req.body;

    if (!meetingId) {
      return res.status(400).json({ error: 'Meeting ID required' });
    }

    const result = await meetingBot.leaveMeeting(meetingId);
    
    broadcastToAll({
      type: 'bot-left',
      meetingId,
      result
    });

    res.json({ 
      success: true, 
      result,
      message: 'Bot left the meeting' 
    });
  } catch (error) {
    console.error('Error leaving meeting:', error);
    res.status(500).json({ error: 'Failed to leave meeting' });
  }
});

app.get('/api/bot/status/:meetingId', (req, res) => {
  try {
    const { meetingId } = req.params;
    const meeting = meetingBot.getMeetingStatus(meetingId);

    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }

    res.json({ meeting });
  } catch (error) {
    console.error('Error getting meeting status:', error);
    res.status(500).json({ error: 'Failed to get meeting status' });
  }
});

app.get('/api/bot/active', (req, res) => {
  try {
    const meetings = meetingBot.getActiveMeetings();
    res.json({ meetings });
  } catch (error) {
    console.error('Error getting active meetings:', error);
    res.status(500).json({ error: 'Failed to get active meetings' });
  }
});

app.post('/api/bot/simulate', async (req, res) => {
  try {
    const { meetingId, transcript } = req.body;

    if (!meetingId || !transcript) {
      return res.status(400).json({ error: 'Meeting ID and transcript required' });
    }

    meetingBot.simulateTranscription(meetingId, transcript);

    res.json({ 
      success: true, 
      message: 'Simulation started' 
    });
  } catch (error) {
    console.error('Error simulating transcription:', error);
    res.status(500).json({ error: 'Failed to simulate transcription' });
  }
});

// Bot event listeners
meetingBot.on('joined', ({ meetingId, meeting }) => {
  console.log(`[EVENT] Bot joined meeting: ${meetingId}`);
  broadcastToMeeting(meetingId, {
    type: 'bot-status',
    status: 'joined',
    meetingId,
    meeting
  });
});

meetingBot.on('transcription', ({ meetingId, segment }) => {
  console.log(`[EVENT] Transcription: ${segment.text}`);
  broadcastToMeeting(meetingId, {
    type: 'transcription',
    meetingId,
    segment
  });
});

meetingBot.on('left', ({ meetingId, meeting }) => {
  console.log(`[EVENT] Bot left meeting: ${meetingId}`);
  broadcastToMeeting(meetingId, {
    type: 'bot-status',
    status: 'left',
    meetingId,
    meeting
  });
});

meetingBot.on('recording-update', ({ meetingId, duration }) => {
  broadcastToMeeting(meetingId, {
    type: 'recording-update',
    meetingId,
    duration
  });
});

server.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`WebSocket server ready`);
  console.log(`Meeting Bot service initialized`);
});
