export interface Meeting {
  id: string;
  title: string;
  meeting_date: string;
  transcript_raw?: string;
  summary?: string;
  key_decisions?: string[];
  participants?: string[];
  status: 'processing' | 'ready' | 'failed';
  created_at: string;
}

export interface ActionItem {
  id: string;
  meeting_id: string;
  title: string;
  description?: string;
  assigned_to?: string;
  assigned_by_ai: boolean;
  skill_tags: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  due_date?: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}
