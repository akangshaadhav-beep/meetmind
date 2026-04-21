import { WebSocketServer } from 'ws';

let wss = null;

export function initializeWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on('connection', (ws) => {
    console.log('[WS] Client connected');

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message);
        console.log('[WS] Received:', data);
        
        // Handle different message types
        if (data.type === 'subscribe') {
          ws.meetingId = data.meetingId;
        }
      } catch (error) {
        console.error('[WS] Error parsing message:', error);
      }
    });

    ws.on('close', () => {
      console.log('[WS] Client disconnected');
    });

    ws.send(JSON.stringify({ type: 'connected', message: 'WebSocket connected' }));
  });

  return wss;
}

export function broadcastToMeeting(meetingId, data) {
  if (!wss) return;

  wss.clients.forEach((client) => {
    if (client.readyState === 1 && client.meetingId === meetingId) {
      client.send(JSON.stringify(data));
    }
  });
}

export function broadcastToAll(data) {
  if (!wss) return;

  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
}
