import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Loader2 } from 'lucide-react';
import { localDB } from '../lib/localStorage';
import { Meeting, ActionItem } from '../types';
import { format } from 'date-fns';

export default function MeetingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [activeTab, setActiveTab] = useState<'summary' | 'actions' | 'transcript'>('summary');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMeeting();
  }, [id]);

  const loadMeeting = async () => {
    if (!id) return;
    const meetingData = await localDB.getMeeting(id);
    const items = await localDB.getActionItems(id);
    setMeeting(meetingData);
    setActionItems(items);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin text-[var(--color-accent)]" />
      </div>
    );
  }

  if (!meeting) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-secondary)]">Meeting not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/meetings')}
          className="p-2 rounded-lg hover:bg-[var(--color-bg-elevated)] transition-colors"
        >
          <ArrowLeft size={20} className="text-[var(--color-text-secondary)]" />
        </button>
        <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">{meeting.title}</h1>
      </div>

      <div className="bg-[var(--color-bg-surface)] rounded-xl border border-[var(--color-border)] p-6">
        <div className="flex items-center gap-6 text-sm text-[var(--color-text-secondary)] mb-4">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            {format(new Date(meeting.meeting_date), 'MMMM d, yyyy')}
          </div>
          {meeting.participants && meeting.participants.length > 0 && (
            <div className="flex items-center gap-2">
              <Users size={16} />
              {meeting.participants.join(', ')}
            </div>
          )}
        </div>

        <div className="flex gap-2 border-b border-[var(--color-border-subtle)] mb-6">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'summary'
                ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Summary
          </button>
          <button
            onClick={() => setActiveTab('actions')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'actions'
                ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Action Items ({actionItems.length})
          </button>
          <button
            onClick={() => setActiveTab('transcript')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'transcript'
                ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Transcript
          </button>
        </div>

        {activeTab === 'summary' && (
          <div className="space-y-6">
            {meeting.summary && (
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                  Executive Summary
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {meeting.summary}
                </p>
              </div>
            )}

            {meeting.key_decisions && meeting.key_decisions.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                  Key Decisions
                </h3>
                <div className="space-y-2">
                  {meeting.key_decisions.map((decision, idx) => (
                    <div
                      key={idx}
                      className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg p-3"
                    >
                      <p className="text-sm text-[var(--color-text-secondary)]">{decision}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-4">
            {actionItems.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)] text-center py-8">
                No action items extracted
              </p>
            ) : (
              actionItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-medium text-[var(--color-text-primary)]">
                      {item.title}
                    </h4>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        item.priority === 'critical'
                          ? 'bg-[var(--color-priority-critical)]/10 text-[var(--color-priority-critical)]'
                          : item.priority === 'high'
                          ? 'bg-[var(--color-priority-high)]/10 text-[var(--color-priority-high)]'
                          : item.priority === 'medium'
                          ? 'bg-[var(--color-priority-medium)]/10 text-[var(--color-priority-medium)]'
                          : 'bg-[var(--color-priority-low)]/10 text-[var(--color-priority-low)]'
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-[var(--color-text-secondary)] mb-3">
                      {item.description}
                    </p>
                  )}
                  {item.skill_tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {item.skill_tags.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-[var(--color-accent-subtle)] text-[var(--color-accent)] rounded text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'transcript' && (
          <div className="bg-[var(--color-bg-elevated)] rounded-lg p-4">
            <pre className="text-sm text-[var(--color-text-secondary)] whitespace-pre-wrap font-mono">
              {meeting.transcript_raw || 'No transcript available'}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
