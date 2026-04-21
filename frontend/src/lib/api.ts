const API_URL = 'http://localhost:3001/api';

export async function processMeetingTranscript(transcript: string) {
  const response = await fetch(`${API_URL}/process-meeting`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ transcript }),
  });

  if (!response.ok) {
    throw new Error('Failed to process meeting');
  }

  return response.json();
}

export async function answerMeetingQuestion(
  meetingTitle: string,
  meetingDate: string,
  transcript: string,
  question: string
) {
  const response = await fetch(`${API_URL}/meeting-qa`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ meetingTitle, meetingDate, transcript, question }),
  });

  if (!response.ok) {
    throw new Error('Failed to answer question');
  }

  return response.json();
}
