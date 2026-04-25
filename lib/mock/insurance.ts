import { InsurancePlan } from "@/types";

interface FormularyEntry {
  covered: boolean;
  tier: number;
  copay: number;
  requires_pa: boolean;
  requires_step_therapy: boolean;
  quantity_limit?: string;
}

interface InsurancePlanWithFormulary extends InsurancePlan {
  formulary: Record<string, FormularyEntry>;
}

export const insurancePlans: InsurancePlanWithFormulary[] = [
  {
    id: "bcbs-md-gold",
    name: "BlueCross BlueShield of Maryland Gold Plan",
    pbm: "Express Scripts",
    group_number: "GRP-47291",
    member_id: "XYZ789012",
    formulary: {
      "adderall-xr-20mg": { covered: true, tier: 3, copay: 45, requires_pa: false, requires_step_therapy: false, quantity_limit: "30 capsules/30 days" },
      "adderall-xr-10mg": { covered: true, tier: 3, copay: 35, requires_pa: false, requires_step_therapy: false, quantity_limit: "60 capsules/30 days" },
      "vyvanse-40mg": { covered: true, tier: 3, copay: 55, requires_pa: false, requires_step_therapy: false },
      "amphetamine-salts-20mg": { covered: true, tier: 2, copay: 15, requires_pa: false, requires_step_therapy: false },
      "ozempic-1mg": { covered: true, tier: 4, copay: 90, requires_pa: true, requires_step_therapy: true },
      "lisinopril-10mg": { covered: true, tier: 1, copay: 5, requires_pa: false, requires_step_therapy: false },
      "atorvastatin-20mg": { covered: true, tier: 1, copay: 5, requires_pa: false, requires_step_therapy: false },
    },
  },
  {
    id: "aetna-silver",
    name: "Aetna Silver Choice Plan",
    pbm: "CVS Caremark",
    group_number: "AET-83422",
    member_id: "AET123456",
    formulary: {
      "adderall-xr-20mg": { covered: true, tier: 3, copay: 50, requires_pa: false, requires_step_therapy: false },
      "vyvanse-40mg": { covered: true, tier: 4, copay: 75, requires_pa: true, requires_step_therapy: true },
      "amphetamine-salts-20mg": { covered: true, tier: 2, copay: 10, requires_pa: false, requires_step_therapy: false },
      "lisinopril-10mg": { covered: true, tier: 1, copay: 3, requires_pa: false, requires_step_therapy: false },
    },
  },
  {
    id: "united-bronze",
    name: "UnitedHealthcare Bronze HSA Plan",
    pbm: "OptumRx",
    group_number: "UHC-21938",
    member_id: "UHC987654",
    formulary: {
      "adderall-xr-20mg": { covered: true, tier: 3, copay: 60, requires_pa: false, requires_step_therapy: false },
      "amphetamine-salts-20mg": { covered: true, tier: 2, copay: 12, requires_pa: false, requires_step_therapy: false },
      "lisinopril-10mg": { covered: true, tier: 1, copay: 4, requires_pa: false, requires_step_therapy: false },
    },
  },
];

export function getInsurancePlanById(id: string): InsurancePlanWithFormulary | undefined {
  return insurancePlans.find((p) => p.id === id);
}

export function getFormularyEntry(planId: string, drugId: string): FormularyEntry | undefined {
  return getInsurancePlanById(planId)?.formulary[drugId];
}
