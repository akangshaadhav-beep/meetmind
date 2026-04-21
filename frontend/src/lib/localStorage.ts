import { User, Meeting, ActionItem } from '../types';

const STORAGE_KEYS = {
  USER: 'meetmind_user',
  MEETINGS: 'meetmind_meetings',
  ACTION_ITEMS: 'meetmind_action_items',
};

const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USER)) {
    const demoUser: User = {
      id: 'demo-user-1',
      email: 'demo@meetmind.com',
      name: 'Demo User',
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(demoUser));
  }

  if (!localStorage.getItem(STORAGE_KEYS.MEETINGS)) {
    localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify([]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ACTION_ITEMS)) {
    localStorage.setItem(STORAGE_KEYS.ACTION_ITEMS, JSON.stringify([]));
  }
};

export const localAuth = {
  login: async () => {
    initializeStorage();
    const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
    return { user, error: null };
  },

  logout: async () => {
    return { error: null };
  },

  getUser: () => {
    initializeStorage();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
  },
};

export const localDB = {
  getMeetings: async (): Promise<Meeting[]> => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MEETINGS) || '[]');
  },

  getMeeting: async (id: string): Promise<Meeting | null> => {
    const meetings = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEETINGS) || '[]');
    return meetings.find((m: Meeting) => m.id === id) || null;
  },

  createMeeting: async (meeting: Omit<Meeting, 'id' | 'created_at'>): Promise<Meeting> => {
    const meetings = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEETINGS) || '[]');
    const newMeeting: Meeting = {
      ...meeting,
      id: `meeting-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    meetings.unshift(newMeeting);
    localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify(meetings));
    return newMeeting;
  },

  updateMeeting: async (id: string, updates: Partial<Meeting>): Promise<Meeting> => {
    const meetings = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEETINGS) || '[]');
    const index = meetings.findIndex((m: Meeting) => m.id === id);
    if (index !== -1) {
      meetings[index] = { ...meetings[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify(meetings));
      return meetings[index];
    }
    throw new Error('Meeting not found');
  },

  getActionItems: async (meetingId?: string): Promise<ActionItem[]> => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTION_ITEMS) || '[]');
    if (meetingId) {
      return items.filter((i: ActionItem) => i.meeting_id === meetingId);
    }
    return items;
  },

  createActionItem: async (item: Omit<ActionItem, 'id' | 'created_at'>): Promise<ActionItem> => {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTION_ITEMS) || '[]');
    const newItem: ActionItem = {
      ...item,
      id: `action-${Date.now()}-${Math.random()}`,
      created_at: new Date().toISOString(),
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEYS.ACTION_ITEMS, JSON.stringify(items));
    return newItem;
  },
};

initializeStorage();
