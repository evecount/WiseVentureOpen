export type CallOutcome =
  | "website_referral"
  | "human_transfer"
  | "not_interested"
  | "no_answer"
  | "busy"
  | "voicemail"
  | "unknown";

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
  status:
    | "initiated"
    | "ringing"
    | "in-progress"
    | "completed"
    | "failed"
    | "human_transfer";
  outcome: CallOutcome;
  duration: number; // in seconds
  languageCode: string;
  voiceName: string;
  fullTranscript: string;
  dialogueLog: DialogueEntry[];
}

export interface Lead {
  leadId: string;
  phoneNumber: string;
  initialCallId: string;
  status:
    | "pending_call"
    | "called_no_interest"
    | "website_referred"
    | "transferred_to_human"
    | "signed_up";
  createdAt: string;
  updatedAt: string;
  lastInteraction: string;
  notes?: string;
}

export interface VoiceSample {
  id: string;
  fileName: string;
  uploadDate: string;
  duration: number; // in seconds
  status: 'processing' | 'ready' | 'error';
  audioUrl: string;
}
