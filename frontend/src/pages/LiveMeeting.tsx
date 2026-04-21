import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Radio, Square, ArrowLeft, Users, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { joinMeeting, leaveMeeting, simulateTranscription, connectWebSocket, disconnectWebSocket } from '../lib/botApi';
import toast from 'react-hot-toast';

export default function LiveMeeting() {
  const [meetingUrl, setMeetingUrl] = useState('');
  const [meetingId, setMeetingId] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<any[]>([]);
  const [duration, setDuration] = useState(0);
  const [status, setStatus] = useState<'idle' | 'joining' | 'recording' | 'ended'>('idle');
  const [meeting, setMeeting] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Connect to WebSocket for real-time updates
    const ws = connectWebSocket((data) => {
      console.log('[WS] Received:', data);

      if (data.type === 'bot-status') {
        if (data.status === 'joined') {
          setStatus('recording');
          setIsRecording(true);
          setMeeting(data.meeting);
          toast.success(data.meeting.isRealBot ? 'Real bot joined Google Meet!' : 'Bot joined (simulated)');
        } else if (data.status === 'left') {
          setStatus('ended');
          setIsRecording(false);
          setMeeting(null);
          toast.success('Bot left the meeting');
        }
      } else if (data.type === 'transcription') {
        setTranscript(prev => [...prev, data.segment]);
      } else if (data.type === 'recording-update') {
        setDuration(data.duration);
      }
    });

    return () => {
      disconnectWebSocket();
    };
  }, []);

  const handleJoinMeeting = async () => {
    if (!meetingUrl || !meetingId) {
      toast.error('Please enter meeting URL and ID');
      return;
    }

    try {
      setStatus('joining');
      await joinMeeting(meetingUrl, meetingId);
      toast.success('Bot is joining...');
      
      // Simulate transcription for demo
      setTimeout(() => {
        simulateTranscription(
          meetingId,
          'Hello everyone, let\'s start the meeting. Sarah, can you give us an update on the project? Sure, we\'ve completed 80% of the work. Mike, can you help with testing? Absolutely, I\'ll start tomorrow.'
        );
      }, 3000);
    } catch (error) {
      console.error(error);
      toast.error('Failed to join meeting');
      setStatus('idle');
    }
  };

  const handleLeaveMeeting = async () => {
    try {
      await leaveMeeting(meetingId);
      setStatus('ended');
      setIsRecording(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to leave meeting');
    }
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    return `${hours.toString().padStart(2, '0')}:${(minutes % 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Live Meeting Bot</h1>
          <p className="text-slate-400">Join meetings automatically with AI bot</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                Bot Controls
              </CardTitle>
              <CardDescription>Configure and control the meeting bot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Meeting URL</label>
                <Input
                  placeholder="https://meet.google.com/abc-defg-hij"
                  value={meetingUrl}
                  onChange={(e) => setMeetingUrl(e.target.value)}
                  disabled={isRecording}
                />
                <p className="text-xs text-slate-500">Paste your full Google Meet link</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Meeting ID (Your Label)</label>
                <Input
                  placeholder="my-meeting-1"
                  value={meetingId}
                  onChange={(e) => setMeetingId(e.target.value)}
                  disabled={isRecording}
                />
                <p className="text-xs text-slate-500">Any name to track this meeting (e.g., "standup-jan-15")</p>
              </div>

              <div className="pt-4 space-y-3">
                {!isRecording ? (
                  <Button
                    onClick={handleJoinMeeting}
                    disabled={status === 'joining'}
                    className="w-full"
                    size="lg"
                  >
                    <Radio className="w-4 h-4" />
                    {status === 'joining' ? 'Joining...' : 'Join Meeting'}
                  </Button>
                ) : (
                  <Button
                    onClick={handleLeaveMeeting}
                    variant="destructive"
                    className="w-full"
                    size="lg"
                  >
                    <Square className="w-4 h-4" />
                    Leave Meeting
                  </Button>
                )}
              </div>

              {/* Status */}
              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Status</span>
                  <Badge variant={isRecording ? 'success' : 'secondary'}>
                    {status}
                  </Badge>
                </div>
                {isRecording && (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-400">Duration</span>
                      <span className="text-sm font-mono text-slate-200">
                        {formatDuration(duration)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Transcript Lines</span>
                      <span className="text-sm font-mono text-slate-200">
                        {transcript.length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Transcript */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Live Transcript</CardTitle>
                  <CardDescription>Real-time speech-to-text transcription</CardDescription>
                </div>
                {isRecording && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-sm text-red-400">Recording</span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
              {transcript.length === 0 ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <Users className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 mb-1">No transcript yet</p>
                    <p className="text-sm text-slate-600">
                      {isRecording ? 'Waiting for speech...' : 'Join a meeting to start recording'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {transcript.map((segment, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-800/30 border border-slate-800 animate-slide-up"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-slate-500">
                          {new Date(segment.timestamp).toLocaleTimeString()}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {segment.speaker}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-200">{segment.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Info Card */}
      <Card className={meeting?.isRealBot ? "border-green-500/20 bg-gradient-to-br from-green-500/10 to-emerald-500/10" : "border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-indigo-500/10"}>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className={`w-10 h-10 rounded-lg ${meeting?.isRealBot ? 'bg-green-500/20' : 'bg-blue-500/20'} flex items-center justify-center flex-shrink-0`}>
              {meeting?.isRealBot ? <Bot className="w-5 h-5 text-green-400" /> : <Clock className="w-5 h-5 text-blue-400" />}
            </div>
            <div>
              <h3 className="font-semibold text-slate-200 mb-1">
                {meeting?.isRealBot ? '🎉 Real Google Meet Bot Active!' : 'Demo Mode'}
              </h3>
              <p className="text-sm text-slate-400">
                {meeting?.isRealBot 
                  ? 'The bot has actually joined your Google Meet and is capturing live captions. Make sure captions are enabled in the meeting!'
                  : 'This is a simulated demo. Paste a Google Meet link (meet.google.com) to use the real bot that actually joins your meeting!'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
