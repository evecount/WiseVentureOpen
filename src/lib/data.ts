import type { Call, Lead, VoiceSample } from './types';

const calls: Call[] = [
  {
    callId: 'call_001',
    phoneNumber: '+1 (555) 123-4567',
    startTime: '2024-05-20T10:00:00Z',
    endTime: '2024-05-20T10:01:30Z',
    status: 'completed',
    outcome: 'website_referral',
    duration: 90,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-F',
    fullTranscript: `Bot: "Hello! This is [Your Company Name's Voicebot], calling from Referru.com. We're reaching out today with an exciting opportunity for your business."\nUser: "Hello?"\nBot: "Referru.com is a new platform that allows businesses like yours to earn commissions simply by referring your audience to companies offering valuable free services. Think of it as getting paid for what you already do: sharing great recommendations!"\nUser: "Interesting, tell me more."\nBot: "To get a full overview and explore the types of free services you can refer, please visit Referru.com/partners. Our site has all the details, including success stories and a simple sign-up process."\nUser: "Okay, I'll check it out."\nBot: "Great! Thank you for your time and goodbye!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is [Your Company Name's Voicebot], calling from Referru.com...", timestamp: '2024-05-20T10:00:05Z' },
      { speaker: 'user', text: "Hello?", timestamp: '2024-05-20T10:00:08Z' },
      { speaker: 'bot', text: "Referru.com is a new platform that allows businesses like yours to earn commissions...", timestamp: '2024-05-20T10:00:15Z' },
      { speaker: 'user', text: "Interesting, tell me more.", timestamp: '2024-05-20T10:00:45Z' },
      { speaker: 'bot', text: "To get a full overview... please visit Referru.com/partners.", timestamp: '2024-05-20T10:00:50Z' },
      { speaker: 'user', text: "Okay, I'll check it out.", timestamp: '2024-05-20T10:01:15Z' },
      { speaker: 'bot', text: "Great! Thank you for your time and goodbye!", timestamp: '2024-05-20T10:01:20Z' }
    ]
  },
  {
    callId: 'call_002',
    phoneNumber: '+1 (555) 987-6543',
    startTime: '2024-05-20T10:05:00Z',
    endTime: '2024-05-20T10:05:45Z',
    status: 'completed',
    outcome: 'human_transfer',
    duration: 45,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-F',
    fullTranscript: `Bot: "Hello! This is [Your Company Name's Voicebot], calling from Referru.com..."\nUser: "I have a few specific questions."\nBot: "If you have specific questions or would prefer to speak with a human specialist... please press '1' now."\nUser: *Presses 1*\nBot: "Connecting you now. Please hold."`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is [Your Company Name's Voicebot], calling from Referru.com...", timestamp: '2024-05-20T10:05:05Z' },
      { speaker: 'user', text: "I have a few specific questions.", timestamp: '2024-05-20T10:05:20Z' },
      { speaker: 'bot', text: "If you have specific questions... please press '1' now.", timestamp: '2024-05-20T10:05:25Z' },
      { speaker: 'bot', text: "Connecting you now. Please hold.", timestamp: '2024-05-20T10:05:35Z' }
    ]
  },
  {
    callId: 'call_003',
    phoneNumber: '+1 (555) 246-8135',
    startTime: '2024-05-20T10:10:00Z',
    endTime: '2024-05-20T10:10:20Z',
    status: 'completed',
    outcome: 'not_interested',
    duration: 20,
    languageCode: 'en-GB',
    voiceName: 'en-GB-Wavenet-A',
    fullTranscript: `Bot: "Hello! This is... calling from Referru.com..."\nUser: "Sorry, not interested."\nBot: "I understand. Thank you for your time... Have a great day!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is... calling from Referru.com...", timestamp: '2024-05-20T10:10:05Z' },
      { speaker: 'user', text: "Sorry, not interested.", timestamp: '2024-05-20T10:10:10Z' },
      { speaker: 'bot', text: "I understand. Thank you for your time... Have a great day!", timestamp: '2024-05-20T10:10:15Z' }
    ]
  },
  {
    callId: 'call_004',
    phoneNumber: '+1 (555) 369-2580',
    startTime: '2024-05-20T10:15:00Z',
    endTime: '2024-05-20T10:15:10Z',
    status: 'failed',
    outcome: 'no_answer',
    duration: 10,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-F',
    fullTranscript: 'No answer.',
    dialogueLog: []
  },
  {
    callId: 'call_005',
    phoneNumber: '+1 (555) 135-7924',
    startTime: '2024-05-20T10:20:00Z',
    endTime: '2024-05-20T10:21:00Z',
    status: 'completed',
    outcome: 'voicemail',
    duration: 60,
    languageCode: 'es-US',
    voiceName: 'es-US-Wavenet-A',
    fullTranscript: 'Voicemail detected, no message left.',
    dialogueLog: [
        { speaker: 'bot', text: "Hello! This is... calling from Referru.com...", timestamp: '2024-05-20T10:20:05Z' }
    ]
  },
  {
    callId: 'call_006',
    phoneNumber: '+1 (555) 864-2097',
    startTime: '2024-05-20T11:00:00Z',
    endTime: '2024-05-20T11:01:15Z',
    status: 'completed',
    outcome: 'website_referral',
    duration: 75,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-D',
    fullTranscript: `Bot: "Hello! This is... calling from Referru.com..."\nUser: "How does this work?"\nBot: "Our site has all the details... please visit Referru.com/partners."\nUser: "Got it, thanks."\nBot: "You're welcome. Goodbye!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is... calling from Referru.com...", timestamp: '2024-05-20T11:00:05Z' },
      { speaker: 'user', text: 'How does this work?', timestamp: '2024-05-20T11:00:25Z' },
      { speaker: 'bot', text: 'Our site has all the details... please visit Referru.com/partners.', timestamp: '2024-05-20T11:00:30Z' },
      { speaker: 'user', text: 'Got it, thanks.', timestamp: '2024-05-20T11:01:00Z' },
      { speaker: 'bot', text: "You're welcome. Goodbye!", timestamp: '2024-05-20T11:01:05Z' }
    ]
  },
  {
    callId: 'call_007',
    phoneNumber: '+1 (555) 753-1986',
    startTime: '2024-05-20T11:05:00Z',
    endTime: '2024-05-20T11:05:08Z',
    status: 'failed',
    outcome: 'busy',
    duration: 8,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-D',
    fullTranscript: 'Line was busy.',
    dialogueLog: []
  },
];

const leads: Lead[] = [
  {
    leadId: 'lead_001',
    phoneNumber: '+1 (555) 123-4567',
    initialCallId: 'call_001',
    status: 'website_referred',
    createdAt: '2024-05-20T10:01:30Z',
    updatedAt: '2024-05-20T10:01:30Z',
    lastInteraction: '2024-05-20T10:01:30Z'
  },
  {
    leadId: 'lead_002',
    phoneNumber: '+1 (555) 987-6543',
    initialCallId: 'call_002',
    status: 'transferred_to_human',
    createdAt: '2024-05-20T10:05:45Z',
    updatedAt: '2024-05-20T10:05:45Z',
    lastInteraction: '2024-05-20T10:05:45Z',
    notes: 'Transferred to sales agent John Doe. Prospect had questions about commission structure.'
  },
  {
    leadId: 'lead_003',
    phoneNumber: '+1 (555) 246-8135',
    initialCallId: 'call_003',
    status: 'called_no_interest',
    createdAt: '2024-05-20T10:10:20Z',
    updatedAt: '2024-05-20T10:10:20Z',
    lastInteraction: '2024-05-20T10:10:20Z'
  },
   {
    leadId: 'lead_004',
    phoneNumber: '+1 (555) 864-2097',
    initialCallId: 'call_006',
    status: 'website_referred',
    createdAt: '2024-05-20T11:01:15Z',
    updatedAt: '2024-05-20T11:01:15Z',
    lastInteraction: '2024-05-20T11:01:15Z'
  },
];

const voiceSamples: VoiceSample[] = [
  {
    id: 'vs_001',
    fileName: 'sample_intro_enthusiastic.wav',
    uploadDate: '2024-05-21T14:30:00Z',
    duration: 15,
    status: 'ready',
    audioUrl: '/audio/sample1.wav'
  },
  {
    id: 'vs_002',
    fileName: 'sample_intro_professional.wav',
    uploadDate: '2024-05-21T14:32:00Z',
    duration: 18,
    status: 'ready',
    audioUrl: '/audio/sample2.wav'
  },
  {
    id: 'vs_003',
    fileName: 'voicemail_message.mp3',
    uploadDate: '2024-05-22T09:15:00Z',
    duration: 25,
    status: 'processing',
    audioUrl: ''
  },
];

export async function getCalls(): Promise<Call[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return calls.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
}

export async function getCallById(id: string): Promise<Call | undefined> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return calls.find(call => call.callId === id);
}

export async function getLeads(): Promise<Lead[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return leads.sort((a, b) => new Date(b.lastInteraction).getTime() - new Date(a.lastInteraction).getTime());
}

export async function getLeadById(id: string): Promise<Lead | undefined> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return leads.find(lead => lead.leadId === id);
}

export async function getVoiceSamples(): Promise<VoiceSample[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return voiceSamples.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
}
