

export type CallOutcome =
  | "founder_transfer_accepted"
  | "founder_transfer_declined_website_accepted"
  | "not_interested"
  | "no_answer"
  | "busy"
  | "voicemail"
  | "unknown"
  | "appointment_booked_bot"
  | "appointment_booked_human"
  | "scheduling_link_sent"
  | "info_requested_website_referred"
  | "demo_booked_bot"
  | "demo_booked_human"
  | "demo_link_sent"
  | "gatekeeper_contact_obtained"
  | "gatekeeper_info_sent"
  | "gatekeeper_no_info_obtained"
  | "gatekeeper_rejected_call"
  | "inbound_info_provided"
  | "inbound_call_transferred"
  | "inbound_demo_scheduled";

export interface DialogueEntry {
  speaker: "bot" | "user";
  text: string;
  timestamp: string;
}

export interface Call {
  callId: string;
  phoneNumber: string;
  startTime: string;
  endTime: string;
  direction: 'inbound' | 'outbound';
  status:
    | "initiated"
    | "ringing"
    | "in-progress"
    | "completed"
    | "failed"
    | "founder_transfer_attempted"
    | "founder_transfer_successful"
    | "appointment_scheduled"
    | "scheduling_link_sent"
    | "transferred_to_human_scheduler"
    | "website_referred"
    | "demo_scheduled"
    | "demo_link_sent"
    | "transferred_to_human_demo_scheduler"
    | "inbound_call_received";
  outcome: CallOutcome;
  duration: number; // in seconds
  languageCode: string;
  voiceName: string;
  fullTranscript: string;
  dialogueLog: DialogueEntry[];
  industryCategory: string;
  rejectionReason?: string;
  transferTarget?: string;
  scheduledDateTime?: string;
  schedulingLink?: string;
  scheduledDemoDateTime?: string;
  demoSchedulingLink?: string;
  identifiedContactName?: string;
  identifiedContactEmail?: string;
  identifiedContactPhoneNumber?: string;
}

export interface Lead {
  leadId: string;
  phoneNumber: string;
  initialCallId: string;
  status:
    | "pending_call"
    | "called_no_interest"
    | "website_referred"
    | "founder_transferred"
    | "signed_up"
    | "appointment_pending"
    | "appointment_booked"
    | "transferred_to_scheduler"
    | "demo_pending"
    | "demo_booked"
    | "gatekeeper_pending_followup"
    | "contact_identified_for_direct_call"
    | "info_sent_to_gatekeeper_for_followup"
    | "inbound_inquiry";
  createdAt: string;
  updatedAt: string;
  lastInteraction: string;
  notes?: string;
  industryCategory: string;
  contactName?: string;
  contactEmail?: string;
  contactPhoneNumber?: string;
  nextAppointment?: {
    dateTime: string;
    status: string;
    bookedBy: string;
  };
  nextDemo?: {
    dateTime: string;
    status: string;
    bookedBy: string;
    demoLink: string;
  };
  crmSynced?: boolean;
}

// Based on your architecture plan for the 'users/{userId}/voiceSamples' sub-collection
export interface VoiceSample {
  id: string; // The sample document ID
  storagePath: string;
  durationSeconds: number;
  uploadTimestamp: string;
  status: "UPLOADED" | "VALIDATED" | "TRANSCRIBED" | "ERROR" | "PROCESSING";
  transcription?: string;
  fileName: string; // Added for display purposes
}

// Based on your architecture plan for the 'botPersonas' collection
export interface BotPersona {
    id: string; // The persona document ID (e.g., "default-professional")
    name: string;
    description: string;
    defaultOpeningScript: string;
    llmPromptConfig: {
        rolePrompt: string;
        toneGuidance: string;
    };
    isActive: boolean;
}

// Based on your architecture plan for the 'users' collection
export interface UserProfile {
    uid: string;
    email: string;
    displayName: string;
    voiceCloningStatus: "NOT_STARTED" | "RECORDING_IN_PROGRESS" | "UPLOAD_PENDING" | "TRAINING_IN_PROGRESS" | "TRAINED" | "TRAINING_FAILED";
    clonedVoiceModelId: string | null;
    selectedPersonaId: string;
    preferredVoiceAccent: string; // e.g., "Algenib"
    voiceConsentGiven: boolean;
}
