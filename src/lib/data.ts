
import type { Call, Lead, VoiceSample, BotPersona, UserProfile } from './types';

// --- MOCK DATABASE DATA ---

const calls: Call[] = [
  {
    callId: 'call_001',
    phoneNumber: '+1 (555) 123-4567',
    startTime: '2024-05-20T10:00:00Z',
    endTime: '2024-05-20T10:01:30Z',
    status: 'completed',
    outcome: 'founder_transfer_declined_website_accepted',
    duration: 90,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-F',
    industryCategory: 'Technology',
    fullTranscript: `Bot: "Hello! This is an AI from Referru.com. I'm calling about an exciting opportunity for your business to earn commissions by referring your audience to valuable free services."\nUser: "I'm not sure, tell me more."\nBot: "I understand. In that case, to get a full overview and explore the types of free services you can refer, please visit Referru.com/partners. Our site has all the details, including success stories and a simple sign-up process."\nUser: "Okay, I'll check it out."\nBot: "Great! Thank you for your time and goodbye!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is an AI from Referru.com...", timestamp: '2024-05-20T10:00:05Z' },
      { speaker: 'user', text: "I'm not sure, tell me more.", timestamp: '2024-05-20T10:00:45Z' },
      { speaker: 'bot', text: "I understand. In that case... please visit Referru.com/partners.", timestamp: '2024-05-20T10:00:50Z' },
      { speaker: 'user', text: "Okay, I'll check it out.", timestamp: '2024-05-20T10:01:15Z' },
      { speaker: 'bot', text: "Great! Thank you for your time and goodbye!", timestamp: '2024-05-20T10:01:20Z' }
    ]
  },
  {
    callId: 'call_002',
    phoneNumber: '+1 (555) 987-6543',
    startTime: '2024-05-20T10:05:00Z',
    endTime: '2024-05-20T10:05:45Z',
    status: 'founder_transfer_successful',
    outcome: 'founder_transfer_accepted',
    duration: 45,
    languageCode: 'en-US',
    voiceName: 'en-US-Wavenet-F',
    industryCategory: 'Marketing/Advertising Agency',
    transferTarget: 'Founder Direct Line',
    fullTranscript: `Bot: "Hello! This is an AI from Referru.com..."\nUser: "That sounds very interesting, can I talk to someone?"\nBot: "Given this exciting potential, would you be interested in speaking directly with our founder to find out more about how Referru can benefit your business?"\nUser: "Yes, absolutely."\nBot: "Excellent! I'll connect you now. Please hold while I transfer you to our founder."`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is an AI from Referru.com...", timestamp: '2024-05-20T10:05:05Z' },
      { speaker: 'user', text: "That sounds very interesting, can I talk to someone?", timestamp: '2024-05-20T10:05:20Z' },
      { speaker: 'bot', text: "Given this exciting potential, would you be interested in speaking directly with our founder...?", timestamp: '2024-05-20T10:05:25Z' },
      { speaker: 'user', text: "Yes, absolutely.", timestamp: '2024-05-20T10:05:30Z' },
      { speaker: 'bot', text: "Excellent! I'll connect you now. Please hold...", timestamp: '2024-05-20T10:05:35Z' }
    ]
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
    lastInteraction: '2024-05-20T10:01:30Z',
    industryCategory: 'Technology'
  },
   {
    leadId: 'lead_002',
    phoneNumber: '+1 (555) 987-6543',
    initialCallId: 'call_002',
    status: 'founder_transferred',
    createdAt: '2024-05-20T10:05:45Z',
    updatedAt: '2024-05-20T10:05:45Z',
    lastInteraction: '2024-05-20T10:05:45Z',
    industryCategory: 'Marketing/Advertising Agency'
  },
];

const voiceSamples: VoiceSample[] = [
  {
    id: 'vs_001',
    fileName: 'sample_intro_enthusiastic.wav',
    uploadTimestamp: '2024-05-21T14:30:00Z',
    durationSeconds: 15,
    status: 'VALIDATED',
    transcription: 'Hello, this is a sample of my voice for the cloning process.',
    storagePath: 'gs://your-project-id.appspot.com/voice_samples/user-Abc123/sample_intro_enthusiastic.wav'
  },
  {
    id: 'vs_002',
    fileName: 'sample_intro_professional.wav',
    uploadTimestamp: '2024-05-21T14:32:00Z',
    durationSeconds: 18,
    status: 'VALIDATED',
    transcription: 'I am providing this recording so that an AI can be trained to speak in my voice.',
    storagePath: 'gs://your-project-id.appspot.com/voice_samples/user-Abc123/sample_intro_professional.wav'
  },
  {
    id: 'vs_003',
    fileName: 'voicemail_message.mp3',
    uploadTimestamp: '2024-05-22T09:15:00Z',
    durationSeconds: 25,
    status: 'PROCESSING',
    storagePath: 'gs://your-project-id.appspot.com/voice_samples/user-Abc123/voicemail_message.mp3'
  },
  {
    id: 'vs_004',
    fileName: 'corrupted_sample.wav',
    uploadTimestamp: '2024-05-22T10:00:00Z',
    durationSeconds: 5,
    status: 'ERROR',
    storagePath: 'gs://your-project-id.appspot.com/voice_samples/user-Abc123/corrupted_sample.wav'
  },
];

const botPersonas: BotPersona[] = [
    {
        id: 'recruiter',
        name: 'Partner Recruiter',
        description: 'Goal: Engage prospects about Referru and drive them to speak with the founder.',
        defaultOpeningScript: "Hello! This is an AI from Referru.com. I'm calling about an exciting opportunity for your business to earn commissions by referring your audience to valuable free services.",
        llmPromptConfig: {
            rolePrompt: `You are an AI Partner Recruitment Specialist for Referru.com. Your primary goal is to get the user to agree to speak with the company founder.
Present the core value proposition: "Referru.com is a new platform that allows businesses like yours to earn commissions simply by referring your audience to companies offering valuable free services. There are zero upfront costs to join, and you only earn when your referrals convert."
Then, present the primary call to action: "Given this exciting potential, would you be interested in speaking directly with our founder to find out more about how Referru can benefit your business?"

Handle responses based on these scenarios:
- If they say "Yes" or show positive interest in speaking with the founder: Respond with "Excellent! I'll connect you now. Please hold while I transfer you to our founder." and end your turn.
- If they say "No" or "Not right now" but seem interested in more info: Pivot to the secondary goal. Say: "I understand. In that case, to get a full overview and explore the types of free services you can refer, please visit Referru.com/partners. Our site has all the details, including success stories and a simple sign-up process."
- If they say "Not interested" or "Busy": Politely end the call. Say: "I understand. Thank you for your time. If you change your mind, you can always find us at Referru.com/partners. Have a great day!" and end your turn.
`,
            toneGuidance: 'Maintain a friendly, professional, and confident tone. Be clear and concise.'
        },
        isActive: true
    },
    {
        id: 'scheduler',
        name: 'Appointment Scheduler',
        description: 'Goal: Schedule a 15-min intro call with an interested lead.',
        defaultOpeningScript: "Hello! Thanks for your interest in Referru.com. I'm here to help you schedule a brief 15-minute call with one of our partnership specialists. What day works best for you to connect this week?",
        llmPromptConfig: {
            rolePrompt: `You are an efficient and helpful AI assistant for Referru.com. The user has already expressed interest in a partnership.
Your primary goal is to schedule a 15-minute introductory call between the user and a partnership specialist.
Propose specific days and times, and be ready to handle negotiation. Once a time is agreed upon, confirm it clearly.`,
            toneGuidance: 'Maintain an efficient, helpful, and polite tone.'
        },
        isActive: true
    },
    {
        id: 'demo_scheduler',
        name: 'Demo Scheduler',
        description: 'Goal: Schedule a 30-min product demo with a warm lead.',
        defaultOpeningScript: "Hi there! I saw you were interested in Referru.com. I can set up a quick 30-minute live demo with one of our product experts to show you how it all works. Would you be available sometime this week?",
        llmPromptConfig: {
            rolePrompt: `You are a friendly and engaging AI assistant for Referru.com. The user has shown interest in the product.
Your primary goal is to schedule a 30-minute live product demo with a technical expert.
Propose a few specific time slots and be prepared to find a time that works for the user. Emphasize that the demo is a great way to see the product in action and get technical questions answered.`,
            toneGuidance: 'Maintain a friendly, engaging, and enthusiastic tone.'
        },
        isActive: true
    }
]

const currentUser: UserProfile = {
    uid: 'user-Abc123',
    email: 'admin@referru.com',
    displayName: 'Admin User',
    voiceCloningStatus: 'NOT_STARTED',
    clonedVoiceModelId: null,
    selectedPersonaId: 'recruiter',
    preferredVoiceAccent: 'Algenib',
    voiceConsentGiven: true,
}

// --- MOCK API FUNCTIONS ---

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
  return voiceSamples.sort((a, b) => new Date(b.uploadTimestamp).getTime() - new Date(a.uploadTimestamp).getTime());
}

export async function getBotPersonas(): Promise<BotPersona[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return botPersonas.filter(p => p.isActive);
}

export async function getCurrentUser(): Promise<UserProfile> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return currentUser;
}
