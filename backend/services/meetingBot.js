import { EventEmitter } from 'events';
import GoogleMeetBot from './googleMeetBot.js';

class MeetingBot extends EventEmitter {
  constructor() {
    super();
    this.activeMeetings = new Map();
    this.transcriptionBuffer = new Map();
    this.googleMeetBot = null;
  }

  // Join a meeting
  async joinMeeting(meetingUrl, meetingId, options = {}) {
    console.log(`[BOT] Joining meeting: ${meetingUrl}`);
    
    const meeting = {
      id: meetingId,
      url: meetingUrl,
      startTime: new Date(),
      status: 'joining',
      transcript: [],
      participants: [],
      ...options
    };

    this.activeMeetings.set(meetingId, meeting);
    
    // Check if it's a Google Meet link
    if (meetingUrl.includes('meet.google.com')) {
      try {
        console.log('[BOT] Detected Google Meet link, using real bot...');
        this.googleMeetBot = new GoogleMeetBot();
        
        // Set up caption callback
        this.googleMeetBot.onCaption = (captions) => {
          captions.forEach(caption => {
            this.processAudioChunk(meetingId, { text: caption.text });
          });
        };
        
        await this.googleMeetBot.joinMeeting(meetingUrl, {
          botName: options.botName || 'MeetMind AI'
        });
        
        meeting.status = 'recording';
        meeting.isRealBot = true;
        this.emit('joined', { meetingId, meeting });
        console.log(`[BOT] Successfully joined Google Meet: ${meetingId}`);
        
        // Start recording
        this.startRecording(meetingId);
        
        return meeting;
      } catch (error) {
        console.error('[BOT] Error joining Google Meet:', error);
        meeting.status = 'failed';
        meeting.error = error.message;
        throw error;
      }
    } else {
      // Simulate bot joining for non-Google Meet links
      setTimeout(() => {
        meeting.status = 'recording';
        meeting.isRealBot = false;
        this.emit('joined', { meetingId, meeting });
        console.log(`[BOT] Successfully joined meeting (simulated): ${meetingId}`);
        
        // Start recording simulation
        this.startRecording(meetingId);
      }, 2000);
    }

    return meeting;
  }

  // Start recording audio
  startRecording(meetingId) {
    const meeting = this.activeMeetings.get(meetingId);
    if (!meeting) return;

    console.log(`[BOT] Started recording: ${meetingId}`);
    meeting.recordingStarted = new Date();
    
    // In real implementation, this would capture actual audio
    // For now, we'll simulate with periodic updates
    meeting.recordingInterval = setInterval(() => {
      this.emit('recording-update', { 
        meetingId, 
        duration: Date.now() - meeting.recordingStarted.getTime() 
      });
    }, 5000);
  }

  // Process audio chunk (simulated)
  async processAudioChunk(meetingId, audioData) {
    const meeting = this.activeMeetings.get(meetingId);
    if (!meeting) return;

    // In real implementation, send to Groq Whisper API
    // For now, simulate transcription
    const transcriptSegment = {
      timestamp: new Date(),
      speaker: 'Unknown',
      text: audioData.text || 'Simulated transcription...',
    };

    meeting.transcript.push(transcriptSegment);
    this.emit('transcription', { meetingId, segment: transcriptSegment });

    return transcriptSegment;
  }

  // Leave meeting
  async leaveMeeting(meetingId) {
    const meeting = this.activeMeetings.get(meetingId);
    if (!meeting) return;

    console.log(`[BOT] Leaving meeting: ${meetingId}`);
    
    if (meeting.recordingInterval) {
      clearInterval(meeting.recordingInterval);
    }

    // If using real Google Meet bot, close it
    if (meeting.isRealBot && this.googleMeetBot) {
      try {
        await this.googleMeetBot.leaveMeeting();
        this.googleMeetBot = null;
      } catch (error) {
        console.error('[BOT] Error leaving Google Meet:', error);
      }
    }

    meeting.status = 'ended';
    meeting.endTime = new Date();
    
    this.emit('left', { meetingId, meeting });
    
    // Generate final transcript
    const fullTranscript = meeting.transcript
      .map(seg => `[${seg.timestamp.toISOString()}] ${seg.speaker}: ${seg.text}`)
      .join('\n');

    this.activeMeetings.delete(meetingId);
    
    return {
      meetingId,
      transcript: fullTranscript,
      duration: meeting.endTime - meeting.startTime,
      participants: meeting.participants,
    };
  }

  // Get meeting status
  getMeetingStatus(meetingId) {
    return this.activeMeetings.get(meetingId);
  }

  // Get all active meetings
  getActiveMeetings() {
    return Array.from(this.activeMeetings.values());
  }

  // Simulate real-time transcription (for demo)
  simulateTranscription(meetingId, sampleText) {
    const words = sampleText.split(' ');
    let index = 0;

    const interval = setInterval(() => {
      if (index >= words.length) {
        clearInterval(interval);
        return;
      }

      const chunk = words.slice(index, index + 5).join(' ');
      this.processAudioChunk(meetingId, { text: chunk });
      index += 5;
    }, 2000);

    return interval;
  }
}

export default new MeetingBot();
