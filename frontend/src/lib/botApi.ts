const API_URL = 'http://localhost:3001/api';
const WS_URL = 'ws://localhost:3001';

let ws: WebSocket | null = null;
let reconnectInterval: NodeJS.Timeout | null = null;

export function connectWebSocket(onMessage: (data: any) => void) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    return ws;
  }

  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    console.log('[WS] Connected to server');
    if (reconnectInterval) {
      clearInterval(reconnectInterval);
      reconnectInterval = null;
    }
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage(data);
    } catch (error) {
      console.error('[WS] Error parsing message:', error);
    }
  };

  ws.onerror = (error) => {
    console.error('[WS] Error:', error);
  };

  ws.onclose = () => {
    console.log('[WS] Disconnected from server');
    // Auto-reconnect after 3 seconds
    if (!reconnectInterval) {
      reconnectInterval = setInterval(() => {
        console.log('[WS] Attempting to reconnect...');
        connectWebSocket(onMessage);
      }, 3000);
    }
  };

  return ws;
}

export function disconnectWebSocket() {
  if (ws) {
    ws.close();
    ws = null;
  }
  if (reconnectInterval) {
    clearInterval(reconnectInterval);
    reconnectInterval = null;
  }
}

export async function joinMeeting(meetingUrl: string, meetingId: string, options = {}) {
  const response = await fetch(`${API_URL}/bot/join`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ meetingUrl, meetingId, options }),
  });

  if (!response.ok) {
    throw new Error('Failed to join meeting');
  }

  return response.json();
}

export async function leaveMeeting(meetingId: string) {
  const response = await fetch(`${API_URL}/bot/leave`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ meetingId }),
  });

  if (!response.ok) {
    throw new Error('Failed to leave meeting');
  }

  return response.json();
}

export async function getMeetingStatus(meetingId: string) {
  const response = await fetch(`${API_URL}/bot/status/${meetingId}`);

  if (!response.ok) {
    throw new Error('Failed to get meeting status');
  }

  return response.json();
}

export async function getActiveMeetings() {
  const response = await fetch(`${API_URL}/bot/active`);

  if (!response.ok) {
    throw new Error('Failed to get active meetings');
  }

  return response.json();
}

export async function simulateTranscription(meetingId: string, transcript: string) {
  const response = await fetch(`${API_URL}/bot/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ meetingId, transcript }),
  });

  if (!response.ok) {
    throw new Error('Failed to simulate transcription');
  }

  return response.json();
}
