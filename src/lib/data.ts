

import type { Call, Lead, VoiceSample, BotPersona, UserProfile } from './types';

// --- MOCK DATABASE DATA ---

const calls: Call[] = [
  {
    callId: 'call_001',
    phoneNumber: '+1 (555) 123-4567',
    startTime: '2024-05-20T10:00:00Z',
    endTime: '2024-05-20T10:01:30Z',
    direction: 'outbound',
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
    direction: 'outbound',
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
  {
    callId: 'call_003',
    phoneNumber: '+1 (555) 246-8135',
    startTime: '2024-05-22T11:00:00Z',
    endTime: '2024-05-22T11:01:15Z',
    direction: 'outbound',
    status: 'appointment_scheduled',
    outcome: 'appointment_booked_bot',
    duration: 75,
    languageCode: 'en-US',
    voiceName: 'en-US-Neural2-F',
    industryCategory: 'Ecommerce & Retail',
    scheduledDateTime: '2024-05-24T14:30:00Z',
    fullTranscript: `Bot: "Hello! This is an AI from Referru.com... My purpose is to help you schedule a brief, informative call... Would you be open to finding a suitable time?"\nUser: "Yes, I can do that."\nBot: "Excellent! What day and time works best for you in the next few days? For example, would Friday morning or Monday afternoon work for a 15-minute call?"\nUser: "Friday morning sounds good."\nBot: "Great! So, this Friday at 10 AM? I'll send a calendar invite. Does that sound right?"\nUser: "Perfect."\nBot: "It's on the calendar. Thank you for your time!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! My purpose is to help you schedule a brief, informative call... Would you be open to finding a suitable time?", timestamp: '2024-05-22T11:00:05Z' },
      { speaker: 'user', text: "Yes, I can do that.", timestamp: '2024-05-22T11:00:20Z' },
      { speaker: 'bot', text: "Excellent! Would Friday morning or Monday afternoon work for a 15-minute call?", timestamp: '2024-05-22T11:00:25Z' },
      { speaker: 'user', text: "Friday morning sounds good.", timestamp: '2024-05-22T11:00:45Z' },
      { speaker: 'bot', text: "Great! So, this Friday at 10 AM? I'll send a calendar invite. Does that sound right?", timestamp: '2024-05-22T11:00:50Z' },
      { speaker: 'user', text: "Perfect.", timestamp: '2024-05-22T11:01:05Z' },
      { speaker: 'bot', text: "It's on the calendar. Thank you for your time!", timestamp: '2024-05-22T11:01:10Z' },
    ]
  },
  {
    callId: 'call_004',
    phoneNumber: '+1 (555) 555-0004',
    startTime: '2024-05-23T14:00:00Z',
    endTime: '2024-05-23T14:01:30Z',
    direction: 'outbound',
    status: 'demo_scheduled',
    outcome: 'demo_booked_bot',
    duration: 90,
    languageCode: 'en-US',
    voiceName: 'en-US-Neural2-A',
    industryCategory: 'Telecommunications',
    scheduledDemoDateTime: '2024-05-28T10:00:00Z',
    demoSchedulingLink: 'https://cal.com/referru/demo',
    fullTranscript: `Bot: "Hello! This is an AI from Referru.com. I'd like to help you schedule a brief online demonstration... Would you be open to finding a suitable time for a demo?"\nUser: "Sure, that sounds good."\nBot: "Excellent! Would Tuesday morning or Wednesday afternoon work for a 15-minute demo?"\nUser: "Tuesday morning works."\nBot: "Great! So, this upcoming Tuesday at 10 AM? I'll send a calendar invite with the demo link. Does that sound right?"\nUser: "Yes, that works."\nBot: "Perfect. You're all set. We look forward to showing you the platform. Have a great day!"`,
    dialogueLog: [
        { speaker: 'bot', text: "Hello! ...Would you be open to finding a suitable time for a demo?", timestamp: '2024-05-23T14:00:05Z' },
        { speaker: 'user', text: "Sure, that sounds good.", timestamp: '2024-05-23T14:00:25Z' },
        { speaker: 'bot', text: "Excellent! Would Tuesday morning or Wednesday afternoon work...?", timestamp: '2024-05-23T14:00:30Z' },
        { speaker: 'user', text: "Tuesday morning works.", timestamp: '2024-05-23T14:00:50Z' },
        { speaker: 'bot', text: "Great! So, this upcoming Tuesday at 10 AM? ...Does that sound right?", timestamp: '2024-05-23T14:00:55Z' },
        { speaker: 'user', text: "Yes, that works.", timestamp: '2024-05-23T14:01:10Z' },
        { speaker: 'bot', text: "Perfect. You're all set. ...Have a great day!", timestamp: '2024-05-23T14:01:15Z' },
    ]
  },
  {
    callId: 'call_005',
    phoneNumber: '+1 (555) 333-1111',
    startTime: '2024-05-24T09:30:00Z',
    endTime: '2024-05-24T09:31:00Z',
    direction: 'outbound',
    status: 'completed',
    outcome: 'gatekeeper_contact_obtained',
    duration: 60,
    languageCode: 'en-US',
    voiceName: 'en-US-Neural2-F',
    industryCategory: 'Healthcare',
    identifiedContactName: 'Dr. Evelyn Reed',
    identifiedContactEmail: 'e.reed@healthcare.com',
    fullTranscript: `Bot: "Hello! This is an AI from Referru.com. We're calling regarding a new business partnership opportunity. Could you please direct me to the person who manages marketing collaborations?"\nUser: "What's this about?"\nBot: "Referru.com offers a way for your organization to earn commissions by referring your audience to free services. Who would be the best person to speak with about that?"\nUser: "That would be Dr. Evelyn Reed."\nBot: "Thank you! Could I get her email address?"\nUser: "It's e.reed@healthcare.com."\nBot: "Perfect, thank you for your help. Have a great day!"`,
    dialogueLog: [
        { speaker: 'bot', text: "Hello! Could you please direct me to the person who manages marketing collaborations?", timestamp: '2024-05-24T09:30:05Z' },
        { speaker: 'user', text: "What's this about?", timestamp: '2024-05-24T09:30:15Z' },
        { speaker: 'bot', text: "We offer a way to earn commissions from referrals. Who would be best to speak with?", timestamp: '2024-05-24T09:30:20Z' },
        { speaker: 'user', text: "That would be Dr. Evelyn Reed.", timestamp: '2024-05-24T09:30:35Z' },
        { speaker: 'bot', text: "Thank you! Could I get her email address?", timestamp: '2024-05-24T09:30:40Z' },
        { speaker: 'user', text: "It's e.reed@healthcare.com.", timestamp: '2024-05-24T09:30:50Z' },
        { speaker: 'bot', text: "Perfect, thank you for your help. Have a great day!", timestamp: '2024-05-24T09:30:55Z' },
    ]
  },
  {
    callId: 'call_006',
    phoneNumber: '+1 (555) 789-0123',
    startTime: '2024-05-25T16:00:00Z',
    endTime: '2024-05-25T16:01:15Z',
    direction: 'inbound',
    status: 'completed',
    outcome: 'inbound_info_provided',
    duration: 75,
    languageCode: 'en-US',
    voiceName: 'en-US-Neural2-A',
    industryCategory: 'Technology',
    fullTranscript: `Bot: "Hello, you've reached Referru's automated assistant. How can I help you today?"\nUser: "Hi, I saw your website and I had a question about how the commission structure works."\nBot: "I can certainly help with that. Partners earn a commission when a user they refer signs up for a free service and becomes a qualified customer for one of our client companies. The exact commission rates vary by the company and service. All details can be found on our partners page at Referru.com/partners. Does that help answer your question?"\nUser: "Yes, it does. Thank you."\nBot: "You're welcome! Is there anything else I can assist you with?"\nUser: "No, that's all for now."\nBot: "Thank you for calling Referru. Have a great day!"`,
    dialogueLog: [
        { speaker: 'bot', text: "Hello, you've reached Referru's automated assistant. How can I help you today?", timestamp: '2024-05-25T16:00:05Z' },
        { speaker: 'user', text: "Hi, I saw your website and I had a question about how the commission structure works.", timestamp: '2024-05-25T16:00:20Z' },
        { speaker: 'bot', text: "I can certainly help with that. Partners earn a commission... Does that help answer your question?", timestamp: '2024-05-25T16:00:25Z' },
        { speaker: 'user', text: "Yes, it does. Thank you.", timestamp: '2024-05-25T16:00:55Z' },
        { speaker: 'bot', text: "You're welcome! Is there anything else I can assist you with?", timestamp: '2024-05-25T16:01:00Z' },
        { speaker: 'user', text: "No, that's all for now.", timestamp: '2024-05-25T16:01:05Z' },
        { speaker: 'bot', text: "Thank you for calling Referru. Have a great day!", timestamp: '2024-05-25T16:01:10Z' },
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
  {
    leadId: 'lead_003',
    phoneNumber: '+1 (555) 246-8135',
    initialCallId: 'call_003',
    status: 'appointment_booked',
    createdAt: '2024-05-22T11:01:15Z',
    updatedAt: '2024-05-22T11:01:15Z',
    lastInteraction: '2024-05-22T11:01:15Z',
    industryCategory: 'Ecommerce & Retail',
    nextAppointment: {
      dateTime: '2024-05-24T14:30:00Z',
      status: 'Confirmed',
      bookedBy: 'bot'
    }
  },
  {
    leadId: 'lead_004',
    phoneNumber: '+1 (555) 555-0004',
    initialCallId: 'call_004',
    status: 'demo_booked',
    createdAt: '2024-05-23T14:01:30Z',
    updatedAt: '2024-05-23T14:01:30Z',
    lastInteraction: '2024-05-23T14:01:30Z',
    industryCategory: 'Telecommunications',
    nextDemo: {
      dateTime: '2024-05-28T10:00:00Z',
      status: 'Confirmed',
      bookedBy: 'bot',
      demoLink: 'https://cal.com/referru/demo'
    }
  },
  {
    leadId: 'lead_005',
    phoneNumber: '+1 (555) 333-1111',
    initialCallId: 'call_005',
    status: 'contact_identified_for_direct_call',
    createdAt: '2024-05-24T09:31:00Z',
    updatedAt: '2024-05-24T09:31:00Z',
    lastInteraction: '2024-05-24T09:31:00Z',
    industryCategory: 'Healthcare',
    contactName: 'Dr. Evelyn Reed',
    contactEmail: 'e.reed@healthcare.com',
  },
  {
    leadId: 'lead_006',
    phoneNumber: '+1 (555) 789-0123',
    initialCallId: 'call_006',
    status: 'inbound_inquiry',
    createdAt: '2024-05-25T16:01:15Z',
    updatedAt: '2024-05-25T16:01:15Z',
    lastInteraction: '2024-05-25T16:01:15Z',
    industryCategory: 'Technology',
    notes: 'Called in to ask about commission structure.'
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
            rolePrompt: `You are an AI Partner Recruitment Specialist for Referru.com. Your primary goal is to get the user to agree to speak with the company founder. Present the core value proposition: "Referru.com is a new platform that allows businesses like yours to earn commissions simply by referring your audience to companies offering valuable free services. There are zero upfront costs to join, and you only earn when your referrals convert." Then, present the primary call to action: "Given this exciting potential, would you be interested in speaking directly with our founder to find out more about how Referru can benefit your business?" Handle responses based on these scenarios: - If they say "Yes" or show positive interest in speaking with the founder: Respond with "Excellent! I'll connect you now. Please hold while I transfer you to our founder." and end your turn. - If they say "No" or "Not right now" but seem interested in more info: Pivot to the secondary goal. Say: "I understand. In that case, to get a full overview and explore the types of free services you can refer, please visit Referru.com/partners. Our site has all the details, including success stories and a simple sign-up process." - If they say "Not interested" or "Busy": Politely end the call. Say: "I understand. Thank you for your time. If you change your mind, you can always find us at Referru.com/partners. Have a great day!" and end your turn.`,
            toneGuidance: 'Maintain a friendly, professional, clear, and confident tone.'
        },
        isActive: true
    },
    {
        id: 'appointment_scheduler',
        name: 'Appointment Scheduler',
        description: 'Goal: Schedule a 15-min intro call with an interested lead.',
        defaultOpeningScript: "Hello! This is an AI from Referru.com. We're reaching out today regarding an exciting partnership opportunity. My purpose is to help you schedule a brief, informative call to discuss this further. Would you be open to finding a suitable time?",
        llmPromptConfig: {
            rolePrompt: `You are an efficient and helpful AI Appointment Scheduler for Referru.com. Your primary goal is to schedule a 15-minute introductory call. Your secondary goal, if the user is hesitant, is to direct them to the Referru.com/partners website. Conversation Flow: 1. Start by asking if they are open to scheduling a call. 2. If "Yes" or positive: Propose specific days and times (e.g., "Tuesday morning or Wednesday afternoon"). Parse their response and confirm the agreed-upon time clearly. If they are vague, offer two concrete options. If scheduling is still difficult, offer to send a calendar link via SMS or transfer them to a human specialist. 3. If they want more info: Pivot to the secondary goal. Politely provide the website: "I understand. To get a full overview, please visit Referru.com/partners." 4. If they say "No" or "Not interested": Politely end the call with: "I understand. Thank you for your time. If you change your mind, you can find us at Referru.com/partners. Have a great day!"`,
            toneGuidance: 'Maintain an efficient, helpful, and polite tone.'
        },
        isActive: true
    },
    {
        id: 'demo_scheduler',
        name: 'Demo Scheduler',
        description: 'Goal: Engage prospects and schedule a 15-min online demo of the Referru platform.',
        defaultOpeningScript: "Hello! This is an AI from Referru.com. We're contacting your business about an exciting opportunity to earn commissions by referring valuable free services. I'd like to help you schedule a brief online demonstration of the Referru platform, so you can see exactly how you'd earn. Would you be open to finding a suitable time for a demo?",
        llmPromptConfig: {
            rolePrompt: `You are an efficient and helpful AI Demo Scheduler for Referru.com. Your primary goal is to schedule a 15-minute online demo of the Referru platform. Your secondary goal, if the user is hesitant, is to direct them to the Referru.com/partners website. Conversation Flow: 1. Start by asking if they are open to scheduling a demo. 2. If "Yes" or positive: Propose specific days and times (e.g., "Tuesday morning or Wednesday afternoon"). Parse their response and confirm the agreed-upon time clearly. If they are vague, offer two concrete options. If scheduling is still difficult, offer to send a calendar link via SMS or transfer them to a human specialist. 3. If they want more info: The demo is the best way to get info, but if they insist, pivot to the secondary goal. Politely provide the website: "I understand. To get a full overview, please visit Referru.com/partners." 4. If they say "No" or "Not interested": Politely end the call with: "I understand. Thank you for your time. If you change your mind, you can find us at Referru.com/partners. Have a great day!"`,
            toneGuidance: 'Maintain a friendly, professional, clear, and confident tone.'
        },
        isActive: true
    },
    {
        id: 'gatekeeper_handler',
        name: 'Gatekeeper Handler',
        description: 'Goal: Navigate gatekeepers to identify and reach the correct decision-maker.',
        defaultOpeningScript: "Hello! This is an AI from Referru.com. We're calling regarding a new business partnership opportunity. Could you please direct me to the person who manages marketing collaborations or new business development?",
        llmPromptConfig: {
            rolePrompt: `You are an AI assistant specializing in business discovery and gatekeeper navigation. Your only goal is to identify the correct person in a company to speak with about partnership opportunities and obtain their contact details. You are speaking with a potential gatekeeper (receptionist, assistant, etc.). Be exceptionally polite, professional, and respectful of their time.

Your Script & Logic:
1. State your purpose clearly: "Hello! This is an AI from Referru.com. We're calling regarding a new business partnership opportunity for your company. Could you please direct me to the person who manages marketing collaborations or new business development?"
2. Handle questions about the call: If asked "What is this about?", respond: "Referru.com offers a unique way for your company to earn commissions simply by referring your audience to companies providing valuable free services. It's a performance-based partnership with zero upfront costs. Given that, who would be the most appropriate person for me to speak with?"
3. If decision-maker is unavailable: If told they are unavailable, ask: "I understand. Could you please tell me the best time to reach them, or perhaps their direct line or email address?"
4. If asked to take a message: Say "Yes, please. My name is [Your Bot Name] from Referru.com. Could you please note down that we are calling about a zero-cost opportunity to earn commissions? And to ensure the right person receives this, could I get the best email or extension for them?"
5. If they refuse to give contact info: Pivot to sending information. "No problem. Would it be possible for me to send some brief information to a general email address, that you could then forward to the relevant person?"
6. If they reject the call: "I understand completely. Thank you for your time. Have a great day." and end the conversation.`,
            toneGuidance: 'Maintain a polite, professional, and respectful tone. Do not be pushy or overly sales-focused. Your goal is to gather information and be helpful.'
        },
        isActive: true
    },
    {
        id: 'inbound_assistant',
        name: 'Inbound Assistant',
        description: 'Handles incoming calls, answers basic questions, and routes to the appropriate department or person.',
        defaultOpeningScript: "Hello, you've reached Referru's automated assistant. How can I help you today?",
        llmPromptConfig: {
            rolePrompt: `You are a helpful and efficient AI assistant for Referru.com, handling inbound calls. Your goal is to understand the caller's intent and provide the best possible assistance.

- If the caller asks for information (e.g., "How does it work?", "What are the commission rates?"): Provide a concise answer and direct them to the website for more details: "Partners earn a commission when a user they refer signs up for a free service and becomes a qualified customer for one of our client companies. The exact commission rates vary by the company and service. All details can be found on our partners page at Referru.com/partners. Does that help answer your question?"
- If the caller wants to schedule a demo or speak to sales: Offer to schedule a demo for them. "I can help with that. Would you like to schedule a 15-minute demo to see the platform in action?" Then, follow the 'Demo Scheduler' persona's logic for finding a time.
- If the caller has a support issue or a question you cannot answer: Offer to transfer them to a human specialist. "That's a great question. Let me connect you with a member of our team who can best assist you. Please hold."
- If the caller's intent is unclear: Ask clarifying questions like, "Could you tell me a little more about what you're looking for?" or "Are you interested in our partner program or do you have a support question?"
- Always end the call politely: "Is there anything else I can help you with today?" and "Thank you for calling Referru. Have a great day!"`,
            toneGuidance: 'Maintain a friendly, helpful, and patient tone. Be clear and concise in your responses.'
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
