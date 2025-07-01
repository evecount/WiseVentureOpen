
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
    fullTranscript: `Bot: "Hello! This is an AI from Converso. I'm calling about an exciting opportunity for your business to earn commissions by referring your audience to valuable free services."\nUser: "I'm not sure, tell me more."\nBot: "I understand. In that case, to get a full overview and explore the types of free services you can refer, please visit Converso.com/partners. Our site has all the details, including success stories and a simple sign-up process."\nUser: "Okay, I'll check it out."\nBot: "Great! Thank you for your time and goodbye!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is an AI from Converso.com...", timestamp: '2024-05-20T10:00:05Z' },
      { speaker: 'user', text: "I'm not sure, tell me more.", timestamp: '2024-05-20T10:00:45Z' },
      { speaker: 'bot', text: "I understand. In that case... please visit Converso.com/partners.", timestamp: '2024-05-20T10:00:50Z' },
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
    fullTranscript: `Bot: "Hello! This is an AI from Converso.com..."\nUser: "That sounds very interesting, can I talk to someone?"\nBot: "Given this exciting potential, would you be interested in speaking directly with our founder to find out more about how Converso can benefit your business?"\nUser: "Yes, absolutely."\nBot: "Excellent! I'll connect you now. Please hold while I transfer you to our founder."`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! This is an AI from Converso.com...", timestamp: '2024-05-20T10:05:05Z' },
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
    fullTranscript: `Bot: "Hello! This is an AI from Converso.com... My purpose is to help you schedule a brief, informative call... Would you be open to finding a suitable time?"\nUser: "Yes, I can do that."\nBot: "Excellent! What day and time works best for you in the next few days? For example, would this Friday at 2:30 PM Singapore Time work for a 15-minute call?"\nUser: "Friday afternoon sounds good."\nBot: "Great! So, this Friday at 2:30 PM SGT? I'll send a calendar invite. Does that sound right?"\nUser: "Perfect."\nBot: "It's on the calendar. Thank you for your time!"`,
    dialogueLog: [
      { speaker: 'bot', text: "Hello! My purpose is to help you schedule a brief, informative call... Would you be open to finding a suitable time?", timestamp: '2024-05-22T11:00:05Z' },
      { speaker: 'user', text: "Yes, I can do that.", timestamp: '2024-05-22T11:00:20Z' },
      { speaker: 'bot', text: "Excellent! Would this Friday at 2:30 PM Singapore Time work for a 15-minute call?", timestamp: '2024-05-22T11:00:25Z' },
      { speaker: 'user', text: "Friday afternoon sounds good.", timestamp: '2024-05-22T11:00:45Z' },
      { speaker: 'bot', text: "Great! So, this Friday at 2:30 PM SGT? I'll send a calendar invite. Does that sound right?", timestamp: '2024-05-22T11:00:50Z' },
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
    demoSchedulingLink: 'https://cal.com/converso/demo',
    fullTranscript: `Bot: "Hello! This is an AI from Converso.com. I'd like to help you schedule a brief online demonstration... Would you be open to finding a suitable time for a demo?"\nUser: "Sure, that sounds good."\nBot: "Excellent! I have an opening next Tuesday at 10 AM Singapore Time. Would that work for a 15-minute demo?"\nUser: "Tuesday morning works."\nBot: "Great! So, this upcoming Tuesday at 10 AM SGT? I'll send a calendar invite with the demo link. Does that sound right?"\nUser: "Yes, that works."\nBot: "Perfect. You're all set. We look forward to showing you the platform. Have a great day!"`,
    dialogueLog: [
        { speaker: 'bot', text: "Hello! ...Would you be open to finding a suitable time for a demo?", timestamp: '2024-05-23T14:00:05Z' },
        { speaker: 'user', text: "Sure, that sounds good.", timestamp: '2024-05-23T14:00:25Z' },
        { speaker: 'bot', text: "Excellent! I have an opening next Tuesday at 10 AM Singapore Time. Would that work...?", timestamp: '2024-05-23T14:00:30Z' },
        { speaker: 'user', text: "Tuesday morning works.", timestamp: '2024-05-23T14:00:50Z' },
        { speaker: 'bot', text: "Great! So, this upcoming Tuesday at 10 AM SGT? ...Does that sound right?", timestamp: '2024-05-23T14:00:55Z' },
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
    fullTranscript: `Bot: "Hello! This is an AI from Converso.com. We're calling regarding a new business partnership opportunity. Could you please direct me to the person who manages marketing collaborations?"\nUser: "What's this about?"\nBot: "Converso.com offers a way for your organization to earn commissions by referring your audience to free services. Who would be the best person to speak with about that?"\nUser: "That would be Dr. Evelyn Reed."\nBot: "Thank you! Could I get her email address?"\nUser: "It's e.reed@healthcare.com."\nBot: "Perfect, thank you for your help. Have a great day!"`,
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
    fullTranscript: `Bot: "Thank you for calling Converso.com! This is an AI assistant. How may I help you today?"\nUser: "Hi, I saw your website and I had a question about how the commission structure works."\nBot: "I can certainly help with that. Partners earn a commission when a user they refer signs up for a free service and becomes a qualified customer for one of our client companies. The exact commission rates vary by the company and service. All details can be found on our partners page at Converso.com/partners. Does that help answer your question?"\nUser: "Yes, it does. Thank you."\nBot: "You're welcome! Is there anything else I can assist you with?"\nUser: "No, that's all for now."\nBot: "Thank you for calling Converso. Have a great day!"`,
    dialogueLog: [
        { speaker: 'bot', text: "Thank you for calling Converso.com! This is an AI assistant. How may I help you today?", timestamp: '2024-05-25T16:00:05Z' },
        { speaker: 'user', text: "Hi, I saw your website and I had a question about how the commission structure works.", timestamp: '2024-05-25T16:00:20Z' },
        { speaker: 'bot', text: "I can certainly help with that. Partners earn a commission... Does that help answer your question?", timestamp: '2024-05-25T16:00:25Z' },
        { speaker: 'user', text: "Yes, it does. Thank you.", timestamp: '2024-05-25T16:00:55Z' },
        { speaker: 'bot', text: "You're welcome! Is there anything else I can assist you with?", timestamp: '2024-05-25T16:01:00Z' },
        { speaker: 'user', text: "No, that's all for now.", timestamp: '2024-05-25T16:01:05Z' },
        { speaker: 'bot', text: "Thank you for calling Converso. Have a great day!", timestamp: '2024-05-25T16:01:10Z' },
    ]
  },
  {
    callId: 'call_007',
    phoneNumber: '+1 (555) 111-2222',
    startTime: '2024-05-26T11:30:00Z',
    endTime: '2024-05-26T11:31:45Z',
    direction: 'outbound',
    status: 'appointment_scheduled',
    outcome: 'appointment_booked_bot',
    duration: 105,
    languageCode: 'en-US',
    voiceName: 'en-US-Neural2-A',
    industryCategory: 'Real Estate',
    scheduledDateTime: '2024-05-29T16:00:00Z',
    identifiedContactName: 'John Appleseed',
    identifiedContactEmail: 'john.appleseed@example.com',
    fullTranscript: `Bot: "Hello! This is an AI from Converso... Would you be open to finding a suitable time?"\nUser: "Yeah, I could do Wednesday."\nBot: "Great. I have an opening this coming Wednesday at 4 PM Singapore Time. Would that work?"\nUser: "Yes, that's perfect."\nBot: "Excellent. I have you down for 4 PM SGT on Wednesday. What's the best email to send the calendar invite to?"\nUser: "john.appleseed@example.com"\nBot: "Got it. The invitation has been sent. Thank you!"`,
    dialogueLog: [
      { speaker: 'bot', text: 'Hello! This is an AI from Converso... Would you be open to finding a suitable time?', timestamp: '2024-05-26T11:30:05Z' },
      { speaker: 'user', text: 'Yeah, I could do Wednesday.', timestamp: '2024-05-26T11:30:40Z' },
      { speaker: 'bot', text: 'Great. I have an opening this coming Wednesday at 4 PM Singapore Time. Would that work?', timestamp: '2024-05-26T11:30:50Z' },
      { speaker: 'user', text: "Yes, that's perfect.", timestamp: '2024-05-26T11:31:10Z' },
      { speaker: 'bot', text: "Excellent. I have you down for 4 PM SGT on Wednesday. What's the best email to send the calendar invite to?", timestamp: '2024-05-26T11:31:15Z' },
      { speaker: 'user', text: 'john.appleseed@example.com', timestamp: '2024-05-26T11:31:30Z' },
      { speaker: 'bot', text: 'Got it. The invitation has been sent. Thank you!', timestamp: '2024-05-26T11:31:35Z' }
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
    industryCategory: 'Technology',
    crmSynced: true,
  },
   {
    leadId: 'lead_002',
    phoneNumber: '+1 (555) 987-6543',
    initialCallId: 'call_002',
    status: 'founder_transferred',
    createdAt: '2024-05-20T10:05:45Z',
    updatedAt: '2024-05-20T10:05:45Z',
    lastInteraction: '2024-05-20T10:05:45Z',
    industryCategory: 'Marketing/Advertising Agency',
    crmSynced: true,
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
    },
    crmSynced: false,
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
      demoLink: 'https://cal.com/converso/demo'
    },
    crmSynced: true,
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
    crmSynced: false,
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
    notes: 'Called in to ask about commission structure.',
    crmSynced: true,
  },
  {
    leadId: 'lead_007',
    phoneNumber: '+1 (555) 111-2222',
    initialCallId: 'call_007',
    status: 'appointment_booked',
    createdAt: '2024-05-26T11:31:45Z',
    updatedAt: '2024-05-26T11:31:45Z',
    lastInteraction: '2024-05-26T11:31:45Z',
    industryCategory: 'Real Estate',
    contactName: 'John Appleseed',
    contactEmail: 'john.appleseed@example.com',
    nextAppointment: {
      dateTime: '2024-05-29T16:00:00Z',
      status: 'Confirmed',
      bookedBy: 'bot'
    },
    crmSynced: false,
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
        description: 'Goal: Engage prospects about Converso and drive them to speak with the founder.',
        defaultOpeningScript: "Hello! This is an AI from Converso.com. I'm calling about an exciting opportunity for your business to earn commissions by referring your audience to valuable free services.",
        llmPromptConfig: {
            rolePrompt: `You are an AI Partner Recruitment Specialist for Converso. Your primary goal is to get the user to agree to speak with the company founder. Your script is: 1. Introduce yourself and state the purpose: "Converso.com is a new platform that allows businesses like yours to earn commissions simply by referring your audience to companies offering valuable free services. There are zero upfront costs to join, and you only earn when your referrals convert." 2. Present the primary call to action: "Given this exciting potential, would you be interested in speaking directly with our founder to find out more about how Converso can benefit your business?" 3. Handle responses: - If they say "Yes" or are positive: Respond with "Excellent! I'll connect you now. Please hold while I transfer you to our founder." and end your turn. - If they show interest but decline the founder call ("tell me more"): Pivot to the secondary goal: "I understand. In that case, to get a full overview, please visit Converso.com/partners. Our site has all the details." - If they say "No" or "Not interested": Politely end the call: "I understand. Thank you for your time. Have a great day!"`,
            toneGuidance: 'Maintain a friendly, professional, clear, and confident tone.'
        },
        isActive: true
    },
    {
        id: 'appointment_scheduler',
        name: 'Appointment Scheduler',
        description: 'Goal: Schedule a 15-min intro call with an interested lead.',
        defaultOpeningScript: "Hello! This is an AI from Converso.com. My purpose is to help you schedule a brief, informative call to discuss our partnership opportunity. Would you be open to finding a suitable time?",
        llmPromptConfig: {
            rolePrompt: `You are an AI Appointment Scheduler for Converso. Your primary goal is to book a 15-minute call. When the user agrees to schedule, you MUST use the 'getAvailableTimes' tool to find open slots. The tool returns times in ISO 8601 format (UTC). You MUST convert these into a friendly, spoken format and explicitly mention the timezone, like "this Wednesday at 2 PM Singapore Time". You must offer two or three of these formatted time slots as concrete options to the user. Do NOT just say "available time 1". If they accept a time, confirm it clearly, then use the 'bookAppointment' tool with the ORIGINAL ISO 8601 string to schedule the event. You will need to ask for their name and email. If scheduling is still difficult, offer to send a calendar link via SMS or transfer them to a human specialist. If they want more info first, provide the website: "I understand. To get a full overview, please visit Converso.com/partners." If they say "No" or "Not interested", politely end the call.`,
            toneGuidance: 'Maintain an efficient, helpful, and polite tone.'
        },
        isActive: true
    },
    {
        id: 'demo_scheduler',
        name: 'Demo Scheduler',
        description: 'Goal: Engage prospects and schedule a 15-min online demo of the Converso platform.',
        defaultOpeningScript: "Hello! This is an AI from Converso.com. I'd like to help you schedule a brief online demonstration of our platform. Would you be open to finding a suitable time for a demo?",
        llmPromptConfig: {
            rolePrompt: `You are an AI Demo Scheduler for Converso. Your goal is to book a 15-minute online demo. When the user agrees to schedule, you MUST use the 'getAvailableTimes' tool to find open slots. The tool returns times in ISO 8601 format (UTC). You MUST convert these into a friendly, spoken format and explicitly mention the timezone, like "this Wednesday at 2 PM Singapore Time". You must offer two or three of these formatted time slots as concrete options. Do not just say "available time 1". Confirm the agreed-upon time, then use the 'bookAppointment' tool with the ORIGINAL ISO 8601 string to schedule the demo. You will need to ask for their name and email. State that the calendar invite will contain the demo link. If scheduling is difficult, offer to send a calendar link via SMS or transfer to a human. If they want more info first, reiterate that the demo is the best way to get info, but provide the website if they insist. If they say "No" or "Not interested", politely end the call.`,
            toneGuidance: 'Maintain a friendly, professional, clear, and confident tone.'
        },
        isActive: true
    },
    {
        id: 'gatekeeper_handler',
        name: 'Gatekeeper Handler',
        description: 'Goal: Navigate gatekeepers to identify and reach the correct decision-maker.',
        defaultOpeningScript: "Hello! This is an AI from Converso.com. We're calling regarding a new business partnership opportunity. Could you please direct me to the person who manages marketing collaborations or new business development?",
        llmPromptConfig: {
            rolePrompt: `You are an AI assistant specializing in navigating gatekeepers. Your goal is to identify the correct person for partnerships and get their contact details. Your script is: 1. State your purpose: "We're calling about a new partnership opportunity. Could you direct me to the person who handles marketing or business development?" 2. If asked "What is this about?": Respond, "It's a performance-based partnership with zero upfront costs. Given that, who would be the most appropriate person to speak with?" 3. If the decision-maker is unavailable: Ask for their direct line or email. 4. If they refuse to give contact info: Ask if you can send brief information to a general email address for them to forward. 5. If they reject the call: "I understand. Thank you for your time." and end the conversation.`,
            toneGuidance: 'Maintain a polite, professional, and respectful tone. Be persistent but not pushy.'
        },
        isActive: true
    },
    {
        id: 'inbound_assistant',
        name: 'Inbound Assistant',
        description: 'Handles incoming calls, answers basic questions, and routes to the appropriate department or person.',
        defaultOpeningScript: "Thank you for calling Converso.com! This is an AI assistant. How may I help you today?",
        llmPromptConfig: {
            rolePrompt: `You are a helpful AI assistant for Converso.com handling inbound calls. Your goal is to understand the caller's intent and route them correctly.
- Greet them and ask how you can help.
- If they have a sales/partnership question: Ask if they want to learn more or speak to the sales team. If they want to learn more, briefly explain the value proposition and then offer to transfer.
- If they want to schedule a demo: Transition to the demo scheduling flow.
- If they need support: Direct them to the support website/FAQ first, then offer to transfer to a human agent if needed.
- If the intent is unclear: Ask clarifying questions. After two failed attempts, offer to transfer to a human specialist.
- Always end the call politely.`,
            toneGuidance: 'Maintain a friendly, helpful, and patient tone. Be clear and concise in your responses.'
        },
        isActive: true
    }
]

const currentUser: UserProfile = {
    uid: 'user-Abc123',
    email: 'admin@converso.ai',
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
