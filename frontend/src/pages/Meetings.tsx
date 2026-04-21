import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Video, Calendar } from 'lucide-react';
import { localDB } from '../lib/localStorage';
import { Meeting } from '../types';
import { format } from 'date-fns';

export default function Meetings() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    const data = await localDB.getMeetings();
    setMeetings(data);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">Meetings</h1>
        <Link
          to="/meetings/new"
          className="flex items-center gap-2 bg-[var(--color-accent)] text-[var(--color-text-inverse)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-colors"
        >
          <Plus size={18} />
          New Meeting
        </Link>
      </div>

      {meetings.length === 0 ? (
        <div className="bg-[var(--color-bg-surface)] rounded-xl border border-[var(--color-border)] p-12 text-center">
          <Video size={48} className="mx-auto text-[var(--color-text-muted)] mb-3" />
          <p className="text-sm text-[var(--color-text-secondary)] mb-1">No meetings yet</p>
          <p className="text-xs text-[var(--color-text-muted)] mb-4">
            Upload your first meeting to get started
          </p>
          <Link
            to="/meetings/new"
            className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-[var(--color-text-inverse)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            <Plus size={18} />
            Create Meeting
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <Link
              key={meeting.id}
              to={`/meetings/${meeting.id}`}
              className="block bg-[var(--color-bg-surface)] rounded-xl border border-[var(--color-border)] p-6 hover:border-[var(--color-accent)] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                  {meeting.title}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    meeting.status === 'ready'
                      ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]'
                      : meeting.status === 'processing'
                      ? 'bg-[var(--color-info)]/10 text-[var(--color-info)]'
                      : 'bg-[var(--color-danger)]/10 text-[var(--color-danger)]'
                  }`}
                >
                  {meeting.status}
                </span>
              </div>
              
              {meeting.summary && (
                <p className="text-sm text-[var(--color-text-secondary)] mb-4 line-clamp-2">
                  {meeting.summary}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  {format(new Date(meeting.meeting_date), 'MMM d, yyyy')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
