import { PatientAssistanceResult } from "@/types";
import { getAssistanceForDrug } from "@/lib/mock/patientAssistance";

export function findPatientAssistance(drugName: string, patientIncomeBracket?: string): PatientAssistanceResult {
  const drugId = drugName.toLowerCase().replace(/\s+/g, "-");
  const result = getAssistanceForDrug(drugId);

  if (!result) {
    return {
      patient_assistance_programs: [],
      goodrx_estimate: undefined,
    };
  }

  const isLowIncome = patientIncomeBracket === "low" || patientIncomeBracket === "very_low";
  return {
    ...result,
    manufacturer_copay_card: isLowIncome ? undefined : result.manufacturer_copay_card,
  };
}
