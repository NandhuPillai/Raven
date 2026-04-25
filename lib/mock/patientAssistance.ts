import { PatientAssistanceResult } from "@/types";

interface AssistanceProgram {
  drug_id: string;
  result: PatientAssistanceResult;
}

const programs: AssistanceProgram[] = [
  {
    drug_id: "adderall-xr-20mg",
    result: {
      manufacturer_copay_card: {
        name: "Adderall XR Savings Card",
        savings: "Pay as little as $30 per prescription (up to $60 savings)",
        eligibility: "Commercially insured patients only. Not valid with Medicare, Medicaid, or other government programs.",
      },
      patient_assistance_programs: [
        {
          name: "Takeda Patient Assistance Program",
          eligibility: "Uninsured or underinsured patients with household income below 400% FPL",
          application_url: "https://www.takeda.com/en-us/patient-support/",
        },
      ],
      goodrx_estimate: 38,
    },
  },
  {
    drug_id: "vyvanse-40mg",
    result: {
      manufacturer_copay_card: {
        name: "Vyvanse Savings Offer",
        savings: "Pay as little as $30 per prescription",
        eligibility: "Commercially insured patients only.",
      },
      patient_assistance_programs: [
        {
          name: "Takeda Together Patient Assistance",
          eligibility: "Income-based eligibility for uninsured patients",
          application_url: "https://www.vyvanse.com/savings",
        },
      ],
      goodrx_estimate: 85,
    },
  },
  {
    drug_id: "ozempic-1mg",
    result: {
      manufacturer_copay_card: {
        name: "Ozempic Savings Offer",
        savings: "Pay as little as $25 per prescription for up to 24 months",
        eligibility: "Commercially insured patients. Not valid for government-funded plans.",
      },
      patient_assistance_programs: [
        {
          name: "Novo Nordisk Patient Assistance Program",
          eligibility: "Uninsured patients with income below 400% FPL",
          application_url: "https://www.novonordisk-us.com/patients/patient-assistance.html",
        },
      ],
      goodrx_estimate: 890,
    },
  },
];

export function getAssistanceForDrug(drugId: string): PatientAssistanceResult | undefined {
  return programs.find((p) => p.drug_id === drugId)?.result;
}
