import { FormularyResult, DrugAlternative } from "@/types";
import { getFormularyEntry } from "@/lib/mock/insurance";
import { getDrugAlternatives, getDrugById } from "@/lib/mock/drugs";
import { demoPatient } from "@/lib/mock/patient";

export function checkFormulary(insuranceId: string, drugName: string, dose: string): FormularyResult {
  const planId = insuranceId || demoPatient.insurance_plan_id;
  const drug = getDrugById(drugName) ?? getDrugById(
    drugName.toLowerCase().replace(/\s+/g, "-") + "-" + dose.toLowerCase()
  );

  const drugId = drug?.id ?? drugName.toLowerCase().replace(/\s+/g, "-");
  const entry = getFormularyEntry(planId, drugId);

  if (!entry) {
    return {
      covered: false,
      requires_prior_auth: false,
      requires_step_therapy: false,
      tier: 0,
      copay_estimate: 0,
      covered_alternatives: getDrugAlternatives(drugId),
    };
  }

  const alternatives: DrugAlternative[] = getDrugAlternatives(drugId).map((alt) => {
    const altDrug = getDrugById(alt.drug_name.toLowerCase().replace(/\s+/g, "-"));
    const altEntry = altDrug ? getFormularyEntry(planId, altDrug.id) : undefined;
    return {
      ...alt,
      covered: altEntry?.covered ?? alt.covered,
      tier: altEntry?.tier ?? alt.tier,
      copay_estimate: altEntry?.copay ?? alt.copay_estimate,
    };
  });

  return {
    covered: entry.covered,
    requires_prior_auth: entry.requires_pa,
    requires_step_therapy: entry.requires_step_therapy,
    tier: entry.tier,
    copay_estimate: entry.copay,
    covered_alternatives: alternatives,
  };
}
