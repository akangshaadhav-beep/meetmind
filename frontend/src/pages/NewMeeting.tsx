import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Loader2 } from 'lucide-react';
import { localDB } from '../lib/localStorage';
import { processMeetingTranscript } from '../lib/api';
import toast from 'react-hot-toast';

export default function NewMeeting() {
  const [title, setTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [transcript, setTranscript] = useState('');
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !meetingDate || !transcript) {
      toast.error('Please fill all required fields');
      return;
    }

    setProcessing(true);

    try {
      const meeting = await localDB.createMeeting({
        title,
        meeting_date: new Date(meetingDate).toISOString(),
        transcript_raw: transcript,
        status: 'processing',
      });

      toast.success('Processing meeting with AI...');

      const result = await processMeetingTranscript(transcript);

      await localDB.updateMeeting(meeting.id, {
        summary: result.summary,
        key_decisions: result.key_decisions,
        participants: result.participants,
        status: 'ready',
      });

      for (const item of result.action_items) {
        await localDB.createActionItem({
          meeting_id: meeting.id,
          title: item.title,
          description: item.description,
          assigned_to: null,
          assigned_by_ai: true,
          skill_tags: item.required_skills,
          priority: item.priority,
          status: 'pending',
        });
      }

      toast.success('Meeting processed successfully!');
      navigate(`/meetings/${meeting.id}`);
    } catch (error) {
      console.error(error);
      toast.error('Failed to process meeting. Make sure backend is running.');
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/meetings')}
          className="p-2 rounded-lg hover:bg-[var(--color-bg-elevated)] transition-colors"
        >
          <ArrowLeft size={20} className="text-[var(--color-text-secondary)]" />
        </button>
        <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">New Meeting</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-[var(--color-bg-surface)] rounded-xl border border-[var(--color-border)] p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
            Meeting Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
            placeholder="e.g. Product Sprint Planning"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
            Meeting Date *
          </label>
          <input
            type="datetime-local"
            value={meetingDate}
            onChange={(e) => setMeetingDate(e.target.value)}
            className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
            Meeting Transcript *
          </label>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] font-mono"
            placeholder="Paste your meeting transcript here..."
            rows={15}
            required
          />
          <p className="text-xs text-[var(--color-text-muted)] mt-2">
            Paste the full transcript of your meeting. The AI will extract action items, decisions, and generate a summary.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={processing}
            className="flex items-center gap-2 bg-[var(--color-accent)] text-[var(--color-text-inverse)] rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload size={18} />
                Process Meeting
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('/meetings')}
            className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-[var(--color-bg-input)] transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
