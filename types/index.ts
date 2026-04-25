// Pharmacy types
export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  chain: string; // "CVS", "Walgreens", "Rite Aid", "Independent", etc.
}

export interface PharmacyRef {
  id: string;
  name: string;
  address: string;
  distance_miles: number;
}

// Prescriber types
export interface Prescriber {
  id: string;
  name: string;
  practice_name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  fax: string;
  specialty: string;
}

// Drug types
export interface Drug {
  id: string;
  name: string;
  generic_name: string;
  brand_name: string;
  dose: string;
  form: string; // "capsule", "tablet", "liquid"
  controlled: boolean;
  schedule?: string; // "II", "III", "IV", "V"
  manufacturer: string;
  shortage_status?: string;
  alternatives: string[];
}

export interface DrugAlternative {
  drug_name: string;
  dose: string;
  covered: boolean;
  tier: number;
  copay_estimate: number;
  requires_pa: boolean;
  note?: string;
}

// Insurance types
export interface InsurancePlan {
  id: string;
  name: string;
  pbm: string; // "Express Scripts", "CVS Caremark", "OptumRx"
  group_number: string;
  member_id: string;
}

// Patient types
export interface Patient {
  id: string;
  name: string;
  dob: string;
  insurance_plan_id: string;
  address: string;
  zip: string;
  phone: string;
}

// Tool response types
export interface PharmacyCallResult {
  transcript: string;
  status: "in_stock" | "out_of_stock" | "back_ordered" | "filled" | "needs_pa";
  can_transfer: boolean;
  estimated_restock?: string;
  alternative_locations?: PharmacyRef[];
}

export interface DoctorCallResult {
  transcript: string;
  response: "approved" | "needs_review" | "denied" | "office_closed";
  action_taken?: string;
  follow_up_eta?: string;
}

export interface FormularyResult {
  covered: boolean;
  requires_prior_auth: boolean;
  requires_step_therapy: boolean;
  tier: number;
  copay_estimate: number;
  covered_alternatives: DrugAlternative[];
}

export interface PharmacyStockResult {
  pharmacies: Array<{
    id: string;
    name: string;
    address: string;
    distance_miles: number;
    in_stock: boolean;
    accepts_transfer: boolean;
  }>;
}

export interface PatientAssistanceResult {
  manufacturer_copay_card?: {
    name: string;
    savings: string;
    eligibility: string;
  };
  patient_assistance_programs: Array<{
    name: string;
    eligibility: string;
    application_url: string;
  }>;
  goodrx_estimate?: number;
}

export interface TransferResult {
  transfer_id: string;
  status: "initiated" | "pending_auth" | "completed" | "failed";
  eta_minutes?: number;
}

// UI/streaming event types
export type AgentStatus = "working" | "done" | "failed";

export interface AgentEvent {
  type: "tool_start" | "tool_result" | "text" | "done" | "error";
  agent?: string;
  action?: string;
  result?: string;
  content?: string;
  error?: string;
}

export interface AgentState {
  id: string;
  name: string;
  action: string;
  status: AgentStatus;
  result?: string;
  timestamp: Date;
}

export interface TimelineEntry {
  id: string;
  timestamp: Date;
  agent: string;
  action: string;
  outcome: string;
  status: "success" | "pending" | "failed";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
